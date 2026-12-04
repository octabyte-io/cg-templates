---
apps:
  code-server:
    fit: "Does Cloud9's main job the same way: an editor and terminal in your browser, running on a server, so your code and builds stay there. The editor is VS Code with extensions from Open VSX, and it runs on any server rather than through the AWS console, but it has no AWS tools, managed AWS credentials or real-time pair editing built in."
    import: no
moving: |
  Your Cloud9 code sits on its environment's disk, so push it to your Git host first, or download the files. Then sign in to code-server with the password Cloudgate created, shown on the app's variables page, and clone the repository in the terminal or drag the files into the Explorer. Install the languages and tools you used, such as the AWS CLI, preferably into your home folder, which is kept when the app updates. code-server does not hand out AWS credentials the way Cloud9 does, so set your own, for example with aws configure. When everything works, delete the Cloud9 environment and its EC2 instance so they stop costing you.
faq:
  - q: "Can I still sign up for AWS Cloud9?"
    a: "No. AWS closed Cloud9 to new customers on 25 July 2024. Existing customers can keep using it as normal, but AWS plans no new features for it."
  - q: "What does AWS recommend instead of Cloud9?"
    a: "AWS points Cloud9 users to its IDE Toolkits, plug-ins for desktop editors, and to AWS CloudShell, a shell in the AWS console. Neither is a full editor in the browser on your own server; code-server is, with the VS Code editor, a terminal and Git."
  - q: "Is AWS Cloud9 free?"
    a: "Cloud9 itself has no charge, but you pay AWS for the EC2 instance and storage it runs on. code-server is free too, and you pay only for the server it runs on, wherever you host it."
  - q: "Can several people edit together in code-server, as in a shared Cloud9 environment?"
    a: "Not out of the box. code-server has one password and no user accounts, so each installation is for one person. code-server's own documentation points to third-party extensions for real-time pair programming; Microsoft's Live Share is not available, because code-server installs extensions from Open VSX instead of Microsoft's marketplace."
---

AWS Cloud9 is Amazon's browser IDE: an editor and terminal opened from the AWS console, running on an EC2 instance or on your own Linux server connected over SSH. Cloud9 has no charge of its own; you pay for the EC2 instance and storage under it.

AWS closed Cloud9 to new customers on 25 July 2024 and plans no new features, so new AWS accounts cannot start using it and existing users are looking for somewhere to move. AWS suggests its IDE Toolkits for desktop editors or AWS CloudShell, a shell rather than an editor. code-server keeps the Cloud9 way of working, an editor in the browser on a server, with VS Code as the editor: free, open source and still updated. It has no AWS tools built in, so you install the AWS CLI and the extensions you need yourself.
