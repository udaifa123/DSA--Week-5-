//____________________________🔹 Doubly Linked List (Real-world use)________________________________
class Node{
    constructor(value) {
        this.value=value;
        this.prev=null;
        this.next=null;
    }
}

class BrowserHistory{
    constructor(home) {
        this.current=new Node(home);
    }

    visit(url) {
        let newNode=new Node(url);

        this.current.next=newNode;
        newNode.prev=this.current;

        this.current=newNode;
    }

    back() {
        if(this.current.prev) {
            this.current=this.current.prev;
        }
        return this.current.value;
    }

    forward() {
        if(this.current.next) {
            this.current=this.current.next;
        }
        return this.current.value;
    }
}




//_______________________Test____________________
let browser=new BrowserHistory("google.com");

browser.visit("youtube.com");
browser.visit("github.com");


console.log(browser.back());
console.log(browser.back());
console.log(browser.forward());





//__________________________Problem 1: Reverse + Find Middle________________________________
function reverse(head) {
    let prev=null;
    let curr=head;

    while(curr) {
        let next=curr.next;
        curr.next=prev;
        prev=curr;
        curr=next;
    }

    return prev;
}

function findMiddle(head) {
    let slow=head;
    let fast=head;

    while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;
    }

    return slow.value;
}





//_______________________________Problem 2: Detect Cycle + Remove Cycle_________________________
function detectAndRemoveCycle(head){
    let slow=head;
    let fast=head;

    while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;

        if(slow ===fast) break;
    }

    if(!fast || !fast.next) return false;

    slow=head;

    while(slow.next !==fast.next) {
        slow=slow.next;
        fast=fast.next;
    }

    fast.next=null;
    return true;
}