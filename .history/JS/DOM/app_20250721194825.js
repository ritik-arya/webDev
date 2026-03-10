let smallImge=document.getElementsByClassName("oldImg");
for(let i=0; i<smallImge.length;i++)
{
    smallImge[i].src=""
    console.dir(smallImge[i].src);
}