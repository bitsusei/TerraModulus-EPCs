// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Error {
			message: string;
		}
		interface Locals {}
		interface PageData {}
		interface PageState {}
		interface Platform {}
		interface EpcData {
			tableOfContents: TableOfContents;
			created: Date;
			status: import("$lib").App.EpcEntry.StatusKey;
			replacement?: [number, ...number[]];
			title: string;
			sn: number;
			version: import("$lib").App.EpcEntry.Version;
			body: string;
		}
		interface EpcStream {
			/** Main XML docs */
			docs: Record<number, EpcData>;
			/** Mapping from Versions to Sequence Numbers */
			docsMap: Record<number, Record<number, number>>;
			indexMap: Record<number, number[]>
			/** Other affiliated files */
			assets: string[];
		}
		interface EpcList {
			map: Record<number, EpcStream>;
			searchEntries: {
				sn: number;
				version: import("$lib").App.EpcEntry.Version;
				title: string,
				content: string,
				created: Date;
				status: import("$lib").App.EpcEntry.StatusKey;
				replacement?: [number, ...number[]];
			}[];
		}
		interface TableOfContents {
			tree: [{
				header: string,
				id: string,
				tree?: TableOfContents["tree"],
			}, ...{
				header: string,
				id: string,
				tree?: TableOfContents["tree"],
			}[]];
		}
	}
}

export {};
