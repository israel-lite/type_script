let user: {
    name: string;
    email: string;
    phone: number;
    siblings: { name: string; age: number }[] 
}[] = [
    {
        name: "Israel",
        email: "israel@gmail.com",
        phone: 1234567890,
        siblings: [
            { name: "eazee", age: 25 },
            { name: "KC", age: 30 }
        ]
    }
];

console.log(user)
