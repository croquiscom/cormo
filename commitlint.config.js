export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // new feature
        'fix', // bug fix
        'hotfix', // hotfix
        'docs', // documentation
        'refactor', // refactoring
        'test', // tests
        'chore', // other chores
      ],
    ],
    'subject-case': [0],
  },
};
