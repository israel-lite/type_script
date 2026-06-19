type PaymentStatus = 'pending' | 'paid' | 'failed';

interface Employee {
    id: string | number,
    name: string,
    salary: number,
    status: PaymentStatus
    bonus?: number
}

let work1: Employee = {
    id: 1,
    name: 'John Doe',
    salary: 50000,
    status: 'paid'
}

let work2: Employee = {
    id: 'E002',
    name: 'Smith',
    salary: 60000,
    status: 'pending',
    bonus: 5000
}

console.log(work1);
console.log(work2);