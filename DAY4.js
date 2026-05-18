//___________________________🔹 Find Middle Node_________________________________
function findMiddle(head) {
    let slow=head;
    let fast=head;

    while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;
    }

    return slow.value;
}




//____________________________🔹 Detect Cycle (Floyd)_____________________________
function hasCycle(head){
    let slow=head;
    let fast=head;

    while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;

        if(slow===fast) {
            return true;
        }
    }
    return false;
}





//_________________________🔹 Find Cycle Start (Advanced)_____________________________
function findCycleStart(head) {
    let slow=head;
    let fast=head;

    while(fast && fast.next) {
        slow=slow.next;
        fast=fast.next.next;

        if(slow===fast) break;
    }

    if(!fast || !fast.next) return null;

    slow=head;

    while(slow !==fast) {
        slow=slow.next;
        fast=fast.next;
    }

    return slow.value;
}




//________________________4. Full Working Example___________________________
class Node{
    constructor(value) {
        this.value=value;
        this.next=null;
    }
}

let head=new Node(10);
head.next=new Node(20);
head.next.next=new Node(30);
head.next.next.next=new Node(40);
head.next.next.next.next=new Node(50);

console.log("Middle:",findMiddle(head));

head.next.next.next.next.next=head.next;

console.log("Has Cycle:",hasCycle(head))