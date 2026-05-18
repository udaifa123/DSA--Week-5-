//____________________________🔹 1. Reverse a Linked List (Most Asked)_______________________
//_______________“3 pointer use cheythu list reverse cheyyanam (prev, curr, next)”__________________
function reverse(head){
    let prev=null;
    let curr=head;

    while(curr){
        let next=curr.next;

        curr.next=prev;
        prev=curr;
        curr=next;
    }

    return prev;
}





//______________________🔹 2. Print Reverse (Without Changing List)______________________
//__________“List modify cheyyathe reverse print cheyyanam”______________________
//_____Code (Stack use)___________________
function printReverse(head){
let stack=[];
let temp=head;

while(temp){
    stack.push(temp.value);
    temp=temp.next;
}

while(stack.length){
    console.log(stack.pop())
}
}




//_________________________🔹 3. Reverse Using Recursion____________________________________
//___________“Recursion use cheythu reverse cheyyanam”________________________
function reverseRecursive(head){
    if(!head || !head.next) return head;

    let newHead=reverseRecursive(head.next);

    head.next.next=head;
    head.next=null;

    return newHead;
}





//_______________________________🔹 4. Reverse First K Nodes_________________________
//________________🔹 4. Reverse First K Nodes____________________________
function reverse(head,k){
    let prev=null;
    let curr=head;
    let count=0;

    while(curr && count < k) {
        let next=curr.next;

        curr.next=prev;
        prev=curr;
        curr=next;

        count++;
    }

    if(head) head.next=curr;

    return prev;
}





//___________________________🔹 5. Check Palindrome (Using Reverse)_______________________
//_________________“List same front & back aanel palindrome”_____________________
function isPalindrome(head){
    if(!head || !head.next) return true;

    let slow=head;
     let fast=head;

     while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;
     }

     let prev=null;
     let curr=slow;

     while(curr) {
        let next=curr.next;
        curr.next=prev;
        prev=curr;
        curr=next;
     }

     let first=head;
     let second=prev;


     while(second){
        if(first.value!==second.value) return false;
        first=first.next;
        second=second.next;
     }

     return true;
}





//______________________test code____________________________
class Node{
    constructor(value){
        this.value=value;
        this.next=null;
    }
}

function printList(head) {
    let temp=head;
    let res="";

    while(temp){
        res+=temp.value+"->";
        temp=temp.next;
    }

    console.log(res+"null");
}

let head=new Node(1);
head.next=new Node(2);
head.next.next=new Node(3);
head.next.next.next=new Node(4);

console.log("Original:");
printList(head);

head=reverse(head);

console.log("Reversed:");
printList(head)