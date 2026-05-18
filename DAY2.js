//_________________________Node Class__________________________________
class Node{
    constructor(value){
        this.value=value;
        this.next=null;
    }
}


//____________________________Print List________________________________
function printList(head){
    let temp=head;
    let res="";

    while(temp){
        res+=temp.value+" ->";
        temp=temp.next;
    }

    console.log(res+"null");
}



//__________________________Insert at Beginning______________________________
function insertAtBeginning(head,value){
    let newNode=new Node(value);
    newNode.next=head;
    return newNode;
}




//___________________________Insert at End_________________________________
function inserAtEnd(head,value){
    let newNode=new Node(value);

    if(!head) return newNode;

    let temp=head;
    while(temp.next){
        temp=temp.next;
    }

    temp.next=newNode;
    return head;
}




//____________________________Delete by Value____________________________
function deleteByValue(head,value){
    if(!head) return null;

    if(head.value===value){
        return head.next;
    }

    let temp=head;

    while(temp.next){
        if(temp.next.value===value){
            temp.next=temp.next.next;
            return head;
        }
        temp=temp.next;
    }
    return head;
}




//________________________________Reverse Linked List____________________________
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




//____________________________FInd Middle Node______________________________
function findMiddle(head){
    let slow=head;
    let fast=head;

    while(fast && fast.next){
        slow=slow.next;
        fast=fast.next.next;
    }

    return slow.value;
}




//______________________________Detect Cycle_______________________________
function hasCycle(head){
    let slow=head;
    let fast=head;

    while(fast && fast.next){
        slow=slow.next;
        fast=fast.next.next;

        if(slow===fast) return true;
    }

    return false;
}





//____________________________Merge Two Sorted Lists__________________________
function merge(l1, l2) {
  let dummy = new Node(0);
  let curr = dummy;

  while (l1 && l2) {
    if (l1.value < l2.value) {
      curr.next = l1;
      l1 = l1.next;
    } else {
      curr.next = l2;
      l2 = l2.next;
    }
    curr = curr.next;
  }

  curr.next = l1 || l2;

  return dummy.next;
}




//________________________________TEST ALL OPERATIONS__________________________________
let head=new Node(10);
head.next=new Node(20);
head.next.next=new Node(30);


console.log("Initial:");
printList(head);

head=insertAtBeginning(head,5);
head=inserAtEnd(head,40);

console.log("After Insert:");
printList(head);

head=deleteByValue(head,20);
console.log("After Delete 20:");
printList(head);


head=reverse(head);
console.log("After Reverse:");
printList(head);


console.log("Middle Node:",findMiddle(head));

console.log("Has Cycle:",hasCycle(head));

let l1=new Node(1);
l1.next=new Node(3);
l1.next.next=new Node(5);

let l2=new Node(2);
l2.next=new Node(4);
l2.next.next=new Node(6);

let merged=merge(l1,l2);
console.log("Merged List:");
printList(merged)