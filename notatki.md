# Instalacje

node -v 
npm -v 
git -v 

# GIT
git clone https://bitbucket.org/ev45ive/sages-coi-angular-adv-0926.git

# Angular CLI
ng version

npm i -g @angular/cli@latest

Angular CLI       : 22.1.8

# Workspace

ng new sages --directory="." -s --style scss --routing --skip-install --ssr true --standalone true --zoneless false 



# Learn you (functional thinking) for a Greater Good!
https://learnyouahaskell.github.io/chapters.html


# UX Design principles
https://m3.material.io/
https://developer.apple.com/design/human-interface-guidelines

# Vertical spacing rythm
https://www.typographymaster.com/tools/vertical-rhythm


# CSS Tokens are system of formulas
```html
<div class="grid gap-5 p-5 m-5"></div>    
```

```css
:root{
    margin-bottom: calc(var(--spacing) * 5) /* 1.25rem = 20px */;
}
```

# Immutable signal value references
https://en.wikipedia.org/wiki/Persistent_data_structure

https://immerjs.github.io/immer/

# CQS - set or get, not both - state is not always immidiately
https://en.wikipedia.org/wiki/Command%E2%80%93query_separation


# UX - Principle of least astonisment - Do not break web browser UX semantics.
https://en.wikipedia.org/wiki/Principle_of_least_astonishment

- Deep linking - link not to page, but to Query State

