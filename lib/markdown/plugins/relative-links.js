import path from 'node:path';
import {visit} from 'unist-util-visit';
import {BASE_HREF, IS_DEPLOYED} from '../../constants.js';

// [./link-path] => [/link-path]
export default function relativeLinks() {
	return tree => {
		visit(tree, ['link', 'linkReference'], node => {
			if (typeof node.url !== 'string') {
				return;
			}

			const isRelative = node.url.startsWith('./');
			if (!isRelative) {
				return;
			}

			node.url = path.resolve(IS_DEPLOYED ? '/' : BASE_HREF, node.url);
		});
	};
}
