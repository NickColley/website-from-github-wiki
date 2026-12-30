import process from 'node:process';
import {getRepoName} from './git.js';

const {CI} = process.env;

const GITHUB_REPOSITORY = getRepoName();

const IS_DEPLOYED = Boolean(CI);

const [GITHUB_REPOSITORY_OWNER, GITHUB_REPOSITORY_NAME] = GITHUB_REPOSITORY
	? GITHUB_REPOSITORY.split('/')
	: '';

const BASE_HREF = IS_DEPLOYED ? `/${GITHUB_REPOSITORY_NAME}/` : '/';

export {
	BASE_HREF,
	IS_DEPLOYED,
	GITHUB_REPOSITORY,
	GITHUB_REPOSITORY_OWNER,
	GITHUB_REPOSITORY_NAME,
};
