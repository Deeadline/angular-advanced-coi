# Example state ui wrapper

```html
<wrapper>

    <!-- contentChild(#loading) ?? viewChild(#loading) + context: {$implicit, error, ... }  -->

    <!-- <ng-template #loading></ng-template> -->
    <!-- <ng-template #error let-error>{{error.message}}</ng-template> -->
    <!-- <ng-template #empty></ng-template> -->

    <ng-template>
        Content 
    </ng-template>

<wrapper>

```