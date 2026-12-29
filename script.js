const scenarioData = {

    fork: {
        name: "Fork & Clone",
        situations: [
            {
                question: "You found an interesting open-source project on GitHub. You want to contribute to it. What should you do first?",
                options: [
                    "Delete the original repository.",
                    "Fork the repository to your GitHub account.",
                    "Push changes directly to the original repository."
                ],
                answer: 1,
                explanation: "Forking creates your own copy of the original repository in your GitHub account.",
                consequence: "Without forking, you may not have permission to make changes directly to the original project.",
                solution: "Open the repository on GitHub and click the Fork button."
            },
            {
                question: "You forked a repository on GitHub. Now you want to download it to your computer. What should you do?",
                options: [
                    "Use git clone with your fork's URL.",
                    "Use git init on GitHub.",
                    "Delete your fork."
                ],
                answer: 0,
                explanation: "The git clone command downloads the repository and its history to your computer.",
                consequence: "Without cloning, you cannot directly work with the repository files on your local computer.",
                solution: "Use: git clone repository-url"
            }
        ]
    },

    branch: {
        name: "Branching",
        situations: [
            {
                question: "You are developing a new feature. Should you directly make changes to the main branch?",
                options: [
                    "Yes, always use the main branch.",
                    "Delete the main branch.",
                    "Create a separate branch for the new feature."
                ],
                answer: 2,
                explanation: "A separate branch allows you to work on a feature without disturbing the main branch.",
                consequence: "Working directly on main can introduce unfinished or untested changes into the main project.",
                solution: "Use: git switch -c feature-name"
            },
            {
                question: "You accidentally pushed your code to the wrong branch. What should you do?",
                options: [
                    "Ignore the mistake.",
                    "Inform your team and carefully move the changes to the correct branch.",
                    "Delete the entire repository."
                ],
                answer: 1,
                explanation: "Inform your team, inspect the changes and move the commits to the intended branch.",
                consequence: "Leaving changes on the wrong branch can confuse collaborators and affect the project workflow.",
                solution: "Create or switch to the correct branch and move the necessary commits using Git."
            }
        ]
    },

    commit: {
        name: "Commits",
        situations: [
            {
                question: "You made changes to your project but forgot to commit them before pushing. What should you do?",
                options: [
                    "Delete all your changes.",
                    "Create another GitHub account.",
                    "Stage your changes, commit them and then push."
                ],
                answer: 2,
                explanation: "Git pushes committed changes. First stage your files, create a commit and then push.",
                consequence: "Your uncommitted changes will not be included in the push.",
                solution: "Use: git add . followed by git commit -m \"message\" and git push."
            },
            {
                question: "You accidentally committed a file that should not be included in your project. What should you do?",
                options: [
                    "Review the commit and remove the unwanted file from the next commit.",
                    "Delete the entire Git repository.",
                    "Ignore the mistake in every situation."
                ],
                answer: 0,
                explanation: "You can create another commit to remove the unwanted file. If it contains sensitive information, take additional steps to remove it from repository history and protect any exposed credentials.",
                consequence: "An unwanted file may contain unnecessary data or sensitive information.",
                solution: "Use git rm --cached filename if you want to stop tracking the file while keeping your local copy, then commit the change."
            }
        ]
    },

    pr: {
        name: "Pull Requests",
        situations: [
            {
                question: "You created a Pull Request, but the project maintainer requested changes. What should you do?",
                options: [
                    "Close your GitHub account.",
                    "Review the feedback, make the requested changes and push another commit.",
                    "Ignore the maintainer."
                ],
                answer: 1,
                explanation: "Pull Requests are reviewed before merging. You can update your branch and the new commits will appear in the existing Pull Request.",
                consequence: "Ignoring requested changes may prevent your contribution from being accepted.",
                solution: "Make the required changes, commit them and push to the same branch."
            },
            {
                question: "You want to contribute to a project, but you do not have permission to push directly to its repository. What should you do?",
                options: [
                    "Fork the project and submit a Pull Request.",
                    "Delete the original repository.",
                    "Try to access another developer's account."
                ],
                answer: 0,
                explanation: "Forking allows you to work on your own copy and propose your changes through a Pull Request.",
                consequence: "Trying to push without permission will fail and may disrupt the contribution process.",
                solution: "Fork the repository, clone your fork, make changes and open a Pull Request."
            }
        ]
    },

    merge: {
        name: "Merge Conflicts",
        situations: [
            {
                question: "Two developers edited the same line of a file. Git reports a merge conflict. What should they do?",
                options: [
                    "Delete both developers' work.",
                    "Ignore the conflict.",
                    "Review both changes and manually resolve the conflict."
                ],
                answer: 2,
                explanation: "Git needs help deciding which changes to keep when conflicting edits cannot be merged automatically.",
                consequence: "If the conflict is not resolved, the merge cannot be completed.",
                solution: "Edit the conflicted file, remove conflict markers, keep the intended changes, then stage and commit the resolved file."
            },
            {
                question: "You started merging a branch, but Git reports conflicts. What should you do next?",
                options: [
                    "Close VS Code immediately.",
                    "Open the conflicted files, resolve the conflicts and complete the merge.",
                    "Delete the entire project."
                ],
                answer: 1,
                explanation: "Git marks the conflicting sections so you can review and decide which changes to keep.",
                consequence: "Leaving unresolved conflicts prevents the merge from finishing successfully.",
                solution: "Resolve the files, run git add ., and complete the merge with a commit if Git requires one."
            }
        ]
    }

};

let currentCategory = "fork";
let currentSituation = 0;
let answered = false;

const categoryName = document.getElementById("category-name");
const progress = document.getElementById("scenario-progress");
const question = document.getElementById("scenario-question");
const options = document.getElementById("scenario-options");
const feedback = document.getElementById("scenario-feedback");
const nextButton = document.getElementById("next-scenario");

const categoryButtons = document.querySelectorAll(".category-card");

function showSituation() {

    const category = scenarioData[currentCategory];
    const situation = category.situations[currentSituation];

    answered = false;

    categoryName.textContent = category.name;

    progress.textContent =
        `Situation ${currentSituation + 1} of ${category.situations.length}`;

    question.textContent = situation.question;

    options.innerHTML = "";
    feedback.innerHTML = "";

    feedback.classList.remove("show");

    nextButton.disabled = true;
    nextButton.textContent =
        currentSituation === category.situations.length - 1
            ? "Category Completed"
            : "Next Situation →";

    situation.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "scenario-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        options.appendChild(button);

    });

}

function checkAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const category = scenarioData[currentCategory];
    const situation = category.situations[currentSituation];

    const buttons = options.querySelectorAll(".scenario-option");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === situation.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== situation.answer) {
            button.classList.add("incorrect");
        }

    });

    const isCorrect = selectedIndex === situation.answer;

    const resultTitle = isCorrect
        ? "Correct! Well done."
        : "Not quite! Let's understand why.";

    feedback.innerHTML = `
        <strong style="color: ${isCorrect ? '#28a745' : '#dc3545'}">
            ${resultTitle}
        </strong>

        <p>${situation.explanation}</p>

        <p class="solution">
            <strong>What could happen?</strong><br>
            ${situation.consequence}
        </p>

        <p class="solution">
            <strong>How to solve it:</strong><br>
            ${situation.solution}
        </p>
    `;

    feedback.classList.add("show");

    nextButton.disabled = false;

    nextButton.textContent =
        currentSituation === category.situations.length - 1
            ? "Category Completed"
            : "Next Situation →";

}

function nextSituation() {

    const category = scenarioData[currentCategory];

    if (!answered) return;

    if (currentSituation < category.situations.length - 1) {

        currentSituation++;

        showSituation();

    } else {

        question.textContent =
            "You've completed the " + category.name + " category!";

        progress.textContent = "Category Completed";

        options.innerHTML = "";

        feedback.innerHTML = `
            <strong style="color: #28a745">
                Great work!
            </strong>
            <p>You have explored all the situations in this category.</p>
            <p>Choose another category above to continue learning.</p>
        `;

        feedback.classList.add("show");

        nextButton.disabled = true;
        nextButton.textContent = "Choose Another Category";

    }

}

function selectCategory(category) {

    currentCategory = category;
    currentSituation = 0;

    categoryButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

    showSituation();

}

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectCategory(button.dataset.category);

    });

});

nextButton.addEventListener("click", nextSituation);

showSituation(); 