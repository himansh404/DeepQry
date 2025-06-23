"use client";

import { useDeepResearchStore } from "@/store/deepResearch";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlaceholdersAndVanishInput } from "../PlaceholdersAndVanishInput";

const formSchema = z.object({
  input: z.string().min(2).max(200),
});

const placeholders = [
  "Enter your research topic...",
  "e.g. How to run DeepSeek R1 locally",
  "e.g. What is the impact of AI on education?",
  "e.g. Best practices for React state management",
];

const UserInput = () => {
  const { setQuestions, setTopic, isLoading, setIsLoading } = useDeepResearchStore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      input: "",
    },
  });

  // Handler for input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    form.setValue("input", e.target.value);
  };

  // Handler for form submit
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = form.getValues();
    if (!values.input || values.input.length < 2) return;
    setIsLoading(true);
    try {
      setTopic(values.input);
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        body: JSON.stringify({ topic: values.input }),
      });
      const data = await response.json();
      if (data.success === false) {
        alert(data.error || "Failed to generate questions. Please try again later.");
        setQuestions([]);
        setIsLoading(false);
        return;
      }
      setQuestions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-[120px] w-full">
      <div
        className="w-full max-w-3xl mx-auto"
        // max-w-3xl makes it longer, remove bg, border, and padding for subtle look
      >
        <PlaceholdersAndVanishInput
          placeholders={placeholders}
          onChange={handleInputChange}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
};

export default UserInput;