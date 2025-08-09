 let commentContainer=document.querySelector("#first-comment");

let inputAppended = false;

commentContainer.addEventListener("click", function (e) {
    let closestContianer=e.target.closest(".comment-container")
    if(e.target.classList.contains("reply")){
    const commentReplyContainer=document.createElement("div");
    commentReplyContainer.className="comment-reply-conainer";
    commentReplyContainer.innerHTML=`<input placeholder="Write your comment" type="text"/>
        <button class="btn-submit">Submit</button>`;
        console.log(commentReplyContainer);
closestContianer.appendChild(commentReplyContainer);

    }else if(e.target.classList.contains("btn-submit")){
        let input=closestContianer.querySelector("input");
        let closestContainerDeleteReply=e.target.closest(".comment-reply-conainer")
        const value=input.value;
        console.log(value);
        const newComment=document.createElement("div");
        newComment.className="comment-container";
        newComment.innerHTML=`<h3>${value}</h3>
    <div class="reply">Reply</div>`
   closestContianer.appendChild(newComment);
   closestContainerDeleteReply.remove();
    }
});

