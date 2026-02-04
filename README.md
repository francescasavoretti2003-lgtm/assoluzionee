# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Deploying Your Application

To make your application public and accessible via a URL, you need to deploy it to a hosting service. This project is set up to work seamlessly with Firebase App Hosting.

The process doesn't involve copying files manually. Instead, you connect your code repository (like GitHub) to Firebase.

### Step-by-Step Instructions

#### Part 1: Push your project to a GitHub Repository

You are currently working inside a development environment that contains all your project files. To get them onto GitHub, you'll need to use a terminal and some `git` commands.

1.  **Create a new repository on GitHub**:
    *   Go to your GitHub account and create a new, empty repository. Do **not** initialize it with a README, .gitignore, or license file, as your project already has these.
    *   After creating the repository, GitHub will show you a page with the repository's URL. It will look something like `https://github.com/your-username/your-repository-name.git`. Copy this URL.

2.  **Upload your code from this environment**:
    *   Open a terminal in this development environment.
    *   GitHub provides instructions for "…or push an existing repository from the command line". You should follow those. The commands will be similar to this (replace the URL with the one you copied):
        ```bash
        git init
        git add .
        git commit -m "First commit"
        git branch -M main
        git remote add origin https://github.com/your-username/your-repository-name.git
        git push -u origin main
        ```
    *   This will upload all your project files to your new GitHub repository.

#### Part 2: Connect Firebase to GitHub

1.  **Navigate to the Firebase Console**:
    *   Go to the [Firebase Console](https://console.firebase.google.com/).
    *   Select the Firebase project associated with this app (the project ID is `studio-5269613713-d4938`).

2.  **Go to App Hosting**:
    *   In the main navigation on the left, under the "Build" section, click on **App Hosting**.

3.  **Connect Your GitHub Repository**:
    *   Follow the on-screen prompts to connect your GitHub account and select the repository you just created.

4.  **Deploy**:
    *   Firebase App Hosting will guide you through the final steps. It will set up a connection that automatically deploys your app every time you push a new change to your `main` branch.

Once the first deployment is complete, you will receive a public URL where you and anyone else can access your application.
