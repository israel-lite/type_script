interface Users {
    name: string;
    email: string;
    phone: string;
    sibling: string[];
}

let user1: Users = {
    name: "eazee",
    email: "israel@gmail.com",
    phone: "123-456-7890",
    sibling: ["KC", "Timo"]
};
console.log(user1);