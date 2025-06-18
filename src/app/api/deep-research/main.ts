import { init } from "next/dist/compiled/webpack/webpack";
import { analyzeFindings, generateSearchQueries, processSearchResults, search } from "./research-functions";
import { ResearchState } from "./types";
import { MAX_ITERATIONS } from "./constants";


export async function deepResearch(researchState:ResearchState,dataStream:any){

    let iteration = 0;
    const initialQueries = await generateSearchQueries(researchState);

    let currentQueries = (initialQueries as any).searchQueries

    while( currentQueries && currentQueries.length > 0 && iteration<MAX_ITERATIONS){
        iteration++;
        
        const searchResults=currentQueries.map((query:string) => search(query, researchState));
        const searchResultsResponses = await Promise.allSettled(searchResults);

        const allSearchResults = searchResultsResponses.filter((result) => result.status === "fulfilled" && result.value.length > 0).map(result=>result.value).flat()

        // process the search results
        const newFindings = await processSearchResults(allSearchResults, researchState);

        researchState.findings = {...researchState.findings, ...newFindings};

        const analysis = await analyzeFindings(researchState, currentQueries, iteration);

        currentQueries=[]
    }

    return initialQueries;
}