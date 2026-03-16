import { error } from "@sveltejs/kit";
import fs from "fs";
import { parseEpc } from "$lib/epc";

export function load(): App.EpcList {
	const list: App.EpcList = {
		map: {},
		searchEntries: [],
	};
	// epc/<serial number>/<sequence>.xml
	// epc/<serial number>/assets/<asset>
	for (const d of fs.readdirSync("epc")) {
		const sn = parseInt(d);
		const assets: App.EpcStream["assets"] = [];
		const docs: Record<number, App.EpcData> = {};
		const docsMap: App.EpcStream["docsMap"] = {};
		const indexMap: App.EpcStream["indexMap"] = {};
		for (const dd of fs.readdirSync(`epc/${d}`)) {
			if (dd.endsWith(".xml")) {
				const seq = parseInt(dd.substring(0, dd.length - 4));
				const epc = parseEpc(fs.readFileSync(`epc/${d}/${dd}`, 'utf-8'));
				if (indexMap[epc.version.major] === undefined)
					indexMap[epc.version.major] = [epc.version.minor];
				else
					indexMap[epc.version.major].push(epc.version.minor);
				list.searchEntries.push({
					sn: epc.sn,
					version: epc.version,
					title: epc.title,
					content: epc.body.replaceAll(/<[^>]+>/g, "")
						.replaceAll(/[^\S\n]+/g, " ")
						.replaceAll(/[^\S\n]*\n[^\S\n]*/g, "\n")
						.trim(),
					created: epc.created,
					status: epc.status,
					replacement: epc.replacement,
				});
				if (docsMap[epc.version.major] === undefined)
					docsMap[epc.version.major] = {[`${epc.version.minor}`]: seq};
				else
					docsMap[epc.version.major][epc.version.minor] = seq;
				docs[seq] = epc;
			} else if (dd === "assets") {
				for (const ddd of fs.readdirSync(`epc/${d}/assets`)) {
					assets.push(ddd);
				}
			} else {
				console.error(`Unknown entry in epc/${d}: ${dd}`)
			}
		}

		list.map[sn] = {
			docs,
			docsMap,
			assets,
			indexMap,
		};
	}

	return list;
}
