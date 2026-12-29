1.AI Tool and Model Used
  > Opencode as ai assisted coding environment and ollama to run models locally.
  > Qwen2.5-Coder 3B and 1.5B.
  > Hugging Face model links:
     https://huggingface.co/Qwen/Qwen2.5-Coder-3B-Instruct
     https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct

2. Most Helpful Prompt:
    below is the most helpful prompt as breaking larger task into smaller prompts helped me to get accurate manageable results.

  > prompt :
     Generate only  2 What If scenarios for the Fork & Clone category.
     Each scenario must contain:
     One practical beginner-friendly question.Three unique answer options.One correctAnswer index (0, 1 or 2).A simple explanation.A correct solution.Use technically accurate Git concepts.Return only valid JavaScript code. Do not modify any files. Do not call tools or subagents.
     

3. AI Mistakes:
  1)  when I gave prompt it did not give me code in  a correct format,each time it called subagents or external tools.
  solution:
  while giving prompt I added extra line that not to call any external tool or subagent and not to give code in json format.
  2) response from the ai were duplicated many times.
  solution:
  instead of giving larger prompt to make whole part once ,I divided part and worked step by step by giving smaller prompt for parcticular part of website inorder to get acccurtae result.
  3) instead of integrating into existing file it created another file
  solution:
  I made my prompt much more clear but using another ai tool.
  whenver I genrate code from opencode ,first I test it ,I  find mistake ,when i am unable to do the same, i paste that code to ai tool to help me out to understand the code.

4.Independent Decision
  1) opencode generated scenario questions for git but some questions were repeated ,some answer options were indentical,explaination were incorrect,generated duplicate categories. I checked code,then i came to know the above consequences.Then I realized that i should not beleive  ai blindly.Started giving prompt again and again untill it gave me manageable result.
  2) before integrating it into my project I tested it.
  3) I decided to use smaller specific prompts instead of generating everything at once.
  4) I also decided to switch from 3B model to 1.5B model when repeated timeouts affected process.