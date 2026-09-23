



# mock data first, validate ui first
- Separate view model design from domain model / api integration
    - design and clarify ui view and models first
    - use flat mock fake data to experiment / verify the ui first
    - we want ability to work freely on ui before relying

# separate by rate of possible changes (SRP/OpenClosed)
- separate layers/responsibilitys by fast/slow changing dimensions
  - is it hardcoded, is it config/dict, is it dynamic param/input
  - component should not keep providing the same unchaning data to child if child can have/get in its own responsibility 

# Use hard tools for consistency: 

- always use ng generate ( with default options ) for creating angular artifacts (components, services, etc.)

- run prettier --write only on generated/changed files

- run eslint and tscheck - only fix problems related to or blocking current change - mention there are other problems to user but not fix them


# HTML / Template
- prefer reusing existing shared, shared ui or material design components before creating your own.
- use modern angular syntax per #angular.instructions
- prefer flat declarative structure, do create deeply nested html componennts without specific roles
- prefer declarative flat component for static hierarchy composing via ng-content + optional/default [select=] slots instead of multiple configuration flags
- prefer ng-template if wrapping compoent owns logic or context that composed code might use 


# CSS
- if parent component needs to change styles of child - child should expose css variable with design token and default value, and parent can set override (like angular DI but for CSS)
- prefer existing material components with options like apperance, dont use ::ng-deep - use proper angular material design tokens (refer to docs)
- instead of multiple flags/inputs/selectors prefer child ::host([variant="..."]) with single responsiblity semantic display variants 


# Aria a11y wcag 
- code has to have follow at least basic correct aria,a11y,wcag 
