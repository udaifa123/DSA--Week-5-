//________________________________Node Class___________________________
class Node {
    constructor(value) {
        this.value=value;
        this.next=null;
    }
}




//____________________________Print List____________________________
function printList(head) {
    let temp=head;
    let res="";

    while(temp) {
        res+=temp.value+"->";
        temp=temp.next;
    }

    console.log(res+"null");
}



//_____________________________Insert at End_________________________
function insertAtEnd(head,value) {
    let newNode=new Node(value);

    if(!head) return newNode;

    let temp=head;
    while(temp.next) {
        temp=temp.next;
    }

    temp.next=newNode;
    return head;
}





//___________________________Delete by Value________________________________
function deleteByValue(head,value) {
    if(!head) return null;

    if(head.value===value) return head.next;

    let temp=head;

    while(temp.next) {
        if(temp.next.value===value) {
            temp.next=temp.next.next;
            return head;
        }
        temp=temp.next;
    }
    return head;
}





//_____________________________Reverse Linked List_________________________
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




//_____________________________Find Middle Node____________________________
function findMiddle(head) {
    let slow=head;
    let fast=head;

    while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;
    }

    return slow.value;
}





//__________________________Detect Cycle________________________
function hasCycle(head) {
    let slow=head;
    let fast=head;

    while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;

        if(slow===fast) return true;
    }

    return false;
}





//______________________________________Merge Sorted Lists_________________________________
function merge(l1,l2) {
    let dummy=new Node(0);
    let curr=dummy;

    while(l1 && l2) {
        if(l1.value <l2.value) {
            curr.next=l1;
            l1=l1.next;
        }else{
            curr.next=l2;
            l2=l2.next;
        }
        curr=curr.next;
    }

    curr.next=l1 || l2;
    return dummy.next;
}





//_______________________________TEST ALL_________________________________
let head=new Node(10);
head=insertAtEnd(head,20);
head=insertAtEnd(head,30);
head=insertAtEnd(head,40);

console.log("Initial:");
printList(head);


hand=deleteByValue(head,20);
console.log("After Delete 20:");
printList(head);

head=reverse(head);
console.log("After Reverse:");
printList(head);

console.log("Middle:",findMiddle(head));

console.log("Has Cycle:",hasCycle(head));

let l1=new Node(1);
l1.next=new Node(3);
l1.next.next=new Node(6);

let l2=new Node(2);
l2.next=new Node(4);
l2.next.next=new Node(6);

let merged=merge(l1,l2);
console.log("Merged List:");
printList(merged)