import {access} from 'node:fs/promises';
import {format} from 'date-fns';
import {getHistory} from './git.js';

function capitalise(word = '') {
	return word.charAt(0).toUpperCase() + word.slice(1);
}

function deslug(slug = '') {
	return slug.replaceAll('-', ' ');
}

async function fileExists(filePath) {
	try {
		await access(filePath);
		return true;
	} catch (error) {
		if (error.code === 'ENOENT') {
			return false;
		}

		throw error;
	}
}

function filterBy(items = [], propertyName, value) {
	return items.find(item => item[propertyName] === value);
}

function formatDate(timestamp) {
	if (!timestamp) {
		return timestamp;
	}

	const date = new Date(timestamp);
	return `${format(date, 'do MMMM yyyy')} at ${format(date, 'h:mmaaa')}`;
}

async function gitLog(filePath) {
	return await getHistory(filePath);
}

function textLength(htmlContent = '') {
	const textContent = htmlContent.replaceAll(/<[^<>]+>/gv, '');
	const trimmedContent = textContent.replaceAll(/\s/gv, '').trim();
	return trimmedContent.length;
}

function print(content = {}) {
	const {dump, safe} = this.env.filters;
	return safe(`<pre><code>${dump(content, 2)}</code></pre>`);
}

export {
	capitalise,
	deslug,
	fileExists,
	filterBy,
	formatDate,
	gitLog,
	textLength,
	print,
};
