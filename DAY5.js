////////////////////////////////////////////////
class Node{
    constructor(value) {
        this.value=value;
        this.next=null;
    }
}

function merge(l1,l2){
    let dummy=new Node(0);
    let curr=dummy;

    while(l1 && l2) {
        if(l1.value < l2.value) {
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


/////////////////////////////////////////////////

function printList(head){
    let temp=head;
    let res="";

    while(temp) {
        res+=temp.value+"->";
        temp=temp.next;
    }

    console.log(res+"null");
}

let l1=new Node(1);
l1.next=new Node(3);
l1.next.next=new Node(5);

let l2=new Node(2);
l2.next=new Node(4);
l2.next.next=new Node(6);

let result=merge(l1,l2);

printList(result)






