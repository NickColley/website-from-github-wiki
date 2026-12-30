import {TemplatePath} from '@11ty/eleventy-utils';
import getUserConfig from './get-user-config.js';

const {join, normalize, getExtension} = TemplatePath;

export default function DefaultFrontmatterPlugin(
	eleventyConfig,
	pluginConfig = {},
) {
	const {all, ...files} = pluginConfig;
	const inputDirectory = eleventyConfig?.dir?.input || '.';
	const frontmatterStore = new Map();
	const extensionStore = new Map();

	const computedConfig = getUserConfig(
		inputDirectory,
		eleventyConfig?.frontMatterParsingOptions,
	);
	const mergedGlobalDefaults = {
		...all,
		...computedConfig,
	};

	if (mergedGlobalDefaults) {
		for (const [key, value] of Object.entries(mergedGlobalDefaults)) {
			eleventyConfig.addGlobalData(key, value);
		}
	}

	if (files) {
		for (const [fileName, frontmatter] of Object.entries(files)) {
			const filePath = join(inputDirectory, fileName);
			if (!filePath) {
				return;
			}

			frontmatterStore.set(filePath, frontmatter);
			const fileExtension = getExtension(filePath);
			if (!fileExtension) {
				return;
			}

			extensionStore.set(fileExtension);
		}
	}

	const fileExtensions = extensionStore.keys().toArray().join(', ');
	if (!fileExtensions) {
		return;
	}

	eleventyConfig.addDataExtension(fileExtensions, {
		parser(filePath) {
			const normalisedPath = normalize(filePath);
			const frontmatter = frontmatterStore.get(normalisedPath);
			if (frontmatter) {
				return frontmatter;
			}
		},
		read: false, // Return file name instead of content
	});
}
