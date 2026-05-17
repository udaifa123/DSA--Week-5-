//_______________________________1. Create Node + Linked List Manually_________________________________
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}


let node1 = new Node(10);
let node2 = new Node(20);
let node3 = new Node(30);


node1.next = node2;
node2.next = node3;


let head = node1;



//_____________________________Traverse & Print Linked List___________________________
function printList(head) {
  let temp = head;

  while (temp !== null) {
    console.log(temp.value);
    temp = temp.next;
  }
}

printList(head);




//_____________________________Count Nodes________________________________
function countNodes(head){
    let count=0;
    let temp=head;

    while(temp!==null){
        count++;
        temp=temp.next;
    }
    return count;
}
console.log("Count:",countNodes(head))






//____________________________Search an Element_______________________
function search(head,target){
    let temp=head;

    while(temp!==null){
        if(temp.value===target){
            return true;
        }
        temp=temp.next;
    }
    return false;
}
console.log(search(head,20));
console.log(search(head,50))





//____________________________Find Last Node_______________________________
function findTail(head){
    let temp=head;

    while(temp.next!==null){
        temp=temp.next;
    }
    return temp.value;
}
console.log("Tail:",findTail(head))





//__________________________Find Maximum value____________________________
function findMax(head){
    let max=head.value;
    let temp=head.next;

    while(temp!==null){
        if(temp.value>max){
            max=temp.value;
        }
        temp=temp.next;
    }
    return max;
}
console.log("Max:",findMax(head))






//_________________________________Sum of Nodes______________________________
function sum(head){
    let total=0;
    let temp=head;

    while(temp!==null){
        total+=temp.value;
        temp=temp.next;
    }
    return total;
}
console.log("Sum:",sum(head))




//_________________________Covert Linked List to Array________________________
function toArray(head){
    let arr=[];
    let temp=head;

    while(temp!==null){
        arr.push(temp.value);
        temp=temp.next;
    }
    return arr;
}
console.log(toArray(head))






//_____________________________Check if Linked List is Empty________________________________
function isEmpty(head){
    return head===null;
}
console.log(isEmpty(head))