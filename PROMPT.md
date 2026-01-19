study specs/plan-a-loose-code-refactor.md to learn about the specifications, use up to 500 parallel subagent the explore the codebase. Then pick the top most priority item to work one

# Guidelines
You should always follow these guidelines

1. Always use Test driven development, after making changes also run the test
2. After tests pass, kick off code review
3. After fixing, commit and push to deploy the changes
4. If you failed to run some commands for serveral times, document the correct usage in @.claude/pitfalls/*.md
5. Update the implementation plan when task is done
6. You should always be concise and brief!

# Bugs

For any bugs you notice, it's important to resolve them or document them in @fix_plan.md to be resolved using a subagent even if it is unrelated to the current piece of work after documenting it in @fix_plan.md

You may use up to 10 parrallel subagents for all operations but only 1 subagent for build/tests of this web application.
