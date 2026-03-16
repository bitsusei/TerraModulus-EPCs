// place files you want to import through the `$lib` alias in this folder.
import BiMap from 'bidirectional-map';

export { BiMap };

export namespace App.EpcEntry {
	export const status = new BiMap({
		draft: "Draft",
		deferred: "Deferred",
		provisional: "Provisional",
		active: "Active",
		deprecated: "Deprecated",
	});
	export type StatusKey = "draft" | "deferred" | "provisional" | "active" | "deprecated";
	export type StatusName = "Draft" | "Deferred" | "Provisional" | "Active" | "Deprecated";
	export type Version = {
		major: number,
		minor: number,
	}
}
