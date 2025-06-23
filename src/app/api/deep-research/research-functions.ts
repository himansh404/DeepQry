import { generateObject, generateText } from "ai";
import { ActivityTracker, ResearchFindings, ResearchState, SearchResult } from "./types";
import { exa, openrouter } from "./services";
import { z } from "zod";
import {
  ANALYSIS_SYSTEM_PROMPT,
  EXTRACTION_SYSTEM_PROMPT,
  getAnalysisPrompt,
  getExtractionPrompt,
  getPlanningPrompt,
  getReportPrompt,
  PLANNING_SYSTEM_PROMPT,
  REPORT_SYSTEM_PROMPT,
} from "./prompts";
import { callModel } from "./model-caller";
import { combineFindings } from "./utils";
import { MAX_CONTENT_CHARS, MAX_ITERATIONS, MAX_SEARCH_RESULTS, MODELS } from "./constants";
import { ActivityIcon } from "lucide-react";

export async function generateSearchQueries(researchState: ResearchState,activityTracker:ActivityTracker) {

  activityTracker.add("planning","complete","Crafted the research plan");

  const result = await callModel(
    {
      model: MODELS.PLANNING,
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

  activityTracker.add("planning","complete","Crafted the research plan");

  return result;
}

export async function search(
  query: string,
  researchState: ResearchState,
  activityTracker : ActivityTracker
): Promise<SearchResult[]> {

  activityTracker.add("search","pending",`Seaching for ${query}`); 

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

    // activityTracker.add(
    //   "search",
    //   "complete",
    //   `Found ${filteredResults.length} results for ${query}`
    // );

    return filteredResults;
  } catch (error) {
    console.error("Error during search:", error);
  }
}

export async function extractContent(
  content: string,
  url: string,
  researchState: ResearchState,
  activityTracker : ActivityTracker
) {

  activityTracker.add("extract","pending",`Extracting content for ${url}`); 

  const result = await callModel(
    {
      model: MODELS.EXTRACTION,
      prompt: getExtractionPrompt(
        content,
        researchState.topic,
        researchState.clarificationsText
      ),
      system: EXTRACTION_SYSTEM_PROMPT,
      schema: z.object({
        summary: z.string().describe("A comprehensive summary of the content"),
      }),
    },
    researchState
  );

  activityTracker.add("extract","complete",`Extracted content from ${url}`); 

  return {
    url,
    summary: (result as any).summary,
  };
}
export async function processSearchResults(
  searchResults: SearchResult[],
  researchState: ResearchState,
    activityTracker : ActivityTracker
): Promise<ResearchFindings[]> {
  const extractionPromises = searchResults.map((result) =>
    extractContent(result.content, result.url, researchState,activityTracker)
  );
  const extractionResults = await Promise.allSettled(extractionPromises);

  type extractionResult = { url: string, summary: string }

  const newFindings= extractionResults.filter((result):result is PromiseFulfilledResult<extractionResult> => result.status === "fulfilled" && result.value!=null && result.value!==undefined).map((result)=>{
    const { url, summary } = result.value;
    return {
      source: url,
      summary
    }
  })

  return newFindings;
}


export async function analyzeFindings(
  researchState: ResearchState,
  activityTracker : ActivityTracker,
  currentQueries: string[],
  currentIteration: number
){
  try {

    activityTracker.add("analyze","pending",`Analyzing research Findings (iteration ${currentIteration}) of ${MAX_ITERATIONS}`); 
    
    const contentText = combineFindings(researchState.findings);

    const result = await callModel(
      {
        model: MODELS.ANALYSIS,
        prompt: getAnalysisPrompt(
          contentText,
          researchState.topic,
          researchState.clarificationsText,
          currentQueries,
          currentIteration,
          MAX_ITERATIONS,
          contentText.length
        ),
        system: ANALYSIS_SYSTEM_PROMPT,
        schema: z.object({
          sufficient: z
            .boolean()
            .describe(
              "Whether the collected content is sufficient for a useful report"
            ),
          gaps: z.array(z.string()).describe("Identified gaps in the content"),
          queries: z
            .array(z.string())
            .describe(
              "Search queries for missing informationo. Max 3 queries."
            )
        })
      }, researchState)
      
      const isContentSufficient = typeof result !== 'string'&& result.sufficient;
      activityTracker.add("analyze","complete",`Analyzed collected research findings: ${isContentSufficient ? 'Content is sufficient': 'More research is needed!' }`); 

      return result;


  } catch (error) {
    console.error("Error during analysis:", error);
  }
}

export async function generateReport(researchState:ResearchState,activityTracker : ActivityTracker){

   try {

    activityTracker.add("generate","pending",`Generating comprehensive report!`); 
    
    const contentText = combineFindings(researchState.findings);  

    const report =await callModel({
      model:MODELS.REPORT,
      prompt: getReportPrompt(contentText, researchState.topic, researchState.clarificationsText),
      system: REPORT_SYSTEM_PROMPT
    },researchState)

    activityTracker.add("generate","complete",`Generated comprehensive report,Total tokens Used ${researchState.tokenUsed}. Research completed in ${researchState.completedSteps} steps. `); 

    return report;

   } catch (error) {
    console.error("Error during report generation:", error);
   }
}
// 2.51