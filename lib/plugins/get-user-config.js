import path from 'node:path';
import {readFileSync} from 'node:fs';
import matter from 'gray-matter';

export default function getUserConfig(inputDirectory, options) {
	const configFileName = '_config.md';
	try {
		const file = readFileSync(path.join(inputDirectory, configFileName));
		const {data} = matter(file.toString(), options);
		return data;
	} catch (error) {
		if (error.code === 'ENOENT') {
			return {};
		}

		throw error;
	}
}
