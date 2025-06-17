import { generateObject } from "ai";
import { ResearchState, SearchResult } from "./types";
import { exa, openrouter } from "./services";
import { z } from "zod";
import { getPlanningPrompt, PLANNING_SYSTEM_PROMPT } from "./prompts";
import { callModel } from "./model-caller";

export async function generateSearchQueries(researchState: ResearchState) {
  const result = await callModel(
    {
      model: "meta-llama/llama-4-maverick:free",
      prompt: getPlanningPrompt(
        researchState.topic,
        researchState.clarificationsText
      ),
      system: PLANNING_SYSTEM_PROMPT,
      schema: z.object({
        searchQueries: z
          .array(z.string())
          .describe(
            "The search queries that can be used to find the most relevant content which can be used to write the comprehensive report on the given topic. (max 3 queries)"
          ),
      }),
    },
    researchState
  );

  return result;
}



export async function search(
  query: string,
  ResearchState: ResearchState
): Promise<SearchResult[]> {

  try {
    const searchResult = await exa.searchAndContents(query, {
      type: "keyword",
      numResults: MAX_SEARCH_RESULTS,
      startPublishedDate: new Date(
        Date.now() - 365 * 24 * 60 * 60 * 1000
      ).toISOString(),
      endPublishedDate: new Date().toISOString(),
      startCrawlDate: new Date(
        Date.now() - 365 * 24 * 60 * 60 * 1000
      ).toISOString(),
      endCrawlDate: new Date().toISOString(),
      excludeDomains: ["https://youtube.com"],
      text: {
        maxCharacters: MAX_CONTENT_CHARS,
      },
    });

    const filteredResults = searchResult.results
      .filter((r) => r.title && r.text !== undefined)
      .map((r) => ({
        title: r.title || "",
        url: r.url,
        content: r.text || "",
      }));

    researchState.completedSteps++;

    activityTracker.add("search","complete",`Found ${filteredResults.length} results for ${query}`);


    return filteredResults;
  } catch (error) {
    console.error("Error during search:", error);
  }
}
