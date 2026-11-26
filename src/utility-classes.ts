// Utility Classes
interface Todo {
    title : string,
    description?:string,
    completed?: boolean,
    createdAt: Date,
    assignedTo : string
}

// Partial - make all properties optional

type PartialTodo = Partial<Todo>;

let updatedTodo: PartialTodo= {
    title : "Go to market"
}

// Required - makes all properties required
type RequiredTodo = Required<Todo>;


// Readonly - makes all properties readonly
type ReadonlyTodo = Readonly<Todo>;


// Pick - pick specific properties from interface
type TodoPreview = Pick<Todo, "title" | "completed">;


// Omit - omit specific property
type TodoWithoutDate = Omit<Todo, "createdAt">;


// Record - Construct object type with specific keys and values
type PageInfo = {
    title : string,
    url : string
}
type Pages = "home" | "about" | "contact";

type Merged = Record<Pages, PageInfo> ;

let page : Merged = {
    home: {
        title: "Home",
        url: "/home"
    },
    about :{
        title: "About",
        url: "/about"
    },
    contact: {
        title: "Contact",
        url: "/contact"
    }
}



// ReturnType - get return type of function
function createUser(){
    return {
        id: 1,
        name : "John",
        email: "john@gmail.com"
    }
}


type UserType  = ReturnType<typeof createUser>; 
// This creates Ts dynamic in nature
