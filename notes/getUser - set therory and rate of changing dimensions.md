# Types as Set theory and changing dimensions

```ts

interface User{
    name: string 
    email: string 
    // address:? string
}

// Moment konsumpji: 
function getUserSync(): User | null  { return {} as User} // + if/else/loading

async function getUserAsync(): Promise<User> {  return {} as User } // + await 


let user: User | null; // set of 2


// This function returns ONLY USERS!? 

function getUser(): User {
    // set of 2
    if(!user) throw 'Not logged in' // Type Guard
 
    // set of 1
    return user
} 

```