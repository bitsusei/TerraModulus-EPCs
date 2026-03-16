import { error } from '@sveltejs/kit';
import type { PageLoadEvent } from './$types';
import _ from 'lodash';

const REGEX = /^([1-9]\d*)(?::([1-9]\d*)(?:-([1-9]\d*))?)?$/

export async function load({ parent, params }: PageLoadEvent) {
	const map = (await parent()).map;
	const res = REGEX.exec(params.id)
	if (res === null) throw error(404, "Not Found");
	try {
		const sn = parseInt(res[1]);
		const year = parseInt(res[2] ?? _.last(Object.keys(map[sn].indexMap))!);
		const seq = res[3] === undefined ? _.last(map[sn].indexMap[year])! : parseInt(res[3]);
		const mapSeq = map[sn].docsMap[year][seq];
		const epc = map[sn].docs[mapSeq];
		return { epcId: [epc.sn, mapSeq], title: `EPC ${epc.sn}:${epc.version.major}-${epc.version.minor} - ${epc.title}`, tableOfContents: epc.tableOfContents };
	} catch (e) {
		console.error(e);
		throw error(404, "Not Found");
	}
}
