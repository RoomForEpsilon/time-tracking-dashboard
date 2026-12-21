# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

- View the optimal layout for the site depending ontheir device's screen size

This goal was easy to achieve, since it's one of the central goals of the building responsive layouts learning paths.  Using media queries is the main tool for the job.

- See hover states for all interactive elements on the page 

I just used the :hover, :focus, and :focus-visible properties to style those element.

- Switch between viewing Daily, Weekly, and Monthly stats

My initial solution to the problem was to use a linked list to organize them, and I added an event lister to switch which cards were hidden.  After receiving feedback, I switch the liked list to radio buttons to utilize their build in functions for screen readers.

### Screenshot

![screenshot](./images/screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/RoomForEpsilon/time-tracking-dashboard)
- Live Site URL: [Live Site](https://roomforepsilon.github.io/time-tracking-dashboard/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Mobile-first workflow
- Sass
- JavaScript

### What I learned

At the start of this project, I noticed how many cards there were, and I felt overwhelmed; however, after I started working on it, it wasn't too bad.  Adding the HTML tags was the worst part, because there wasn't a good way to organize it.  I considered using Web Components, but since I intend to learn React soon, I thought React might address the same problems.

Since I was slightly bothered by the amount of HTML, I was more critical of the length of my stylesheet.  I wanted to split it up, and after consulting with ChatGPT, I decided to do that.  ChatGPT suggested splitting up the file according to components, so I did that, and it makes a lot of sense.  Now I just have to get used to doing that for every project.

One interesting thing that I encountered was using radio buttons for the controls of what is being displayed.  Initially, I had it as an unordered list, but that wasn't keyboard-focusable.  ChatGPT suggested the radio buttons, so I did that.  It makes a lot more sense once you consider the functions that come with screen readers.  This is one of the things that isn't initially intuitive but makes sense once you've gained some frontend experience.  I'm at, what, month three?

### Continued development

After I submit this version, I'm going to change it so it populates the information from a JSON file instead of being hard-coded into the HTML.  After that, I'll create an API to store that information.

### Useful resources

- [How to Write a Git Commit Message](https://cbea.ms/git-commit/) - I needed to improve how I used version control, and this article helped inform me.

- [Developer Tip: Keep your Commits "Atomic"](https://www.freshconsulting.com/insights/blog/atomic-commits/) - This is another good article on writing good commit messages.

### AI Collaboration

I used AI to do some routine tasks, such as taking the color and typography information from the Figma file and creating Sass variables and CSS classes.  Unfortunately, the typography information doesn't include everything in the actual design, so I have to look through that.  *Sigh*

I also use it to ask questions.  AI has been very useful for me as a beginner, but I feel that I've outsourced some decision-making to it.  I think once I grow into an intermediate developer, it'll be time to not use it on some projects.  I'm not there quite yet, but I'm approaching it.

## Author

- Frontend Mentor - [@RoomForEpsilon](https://www.frontendmentor.io/profile/RoomForEpsilon)


