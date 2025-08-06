var myCardDetails=[
    {
        "image" : "https://uspoloassn.in/cdn/shop/files/3_f9fdc9db-6195-4a7e-805e-c5ac71ddf528.jpg",
        "brand" : "POLO",
        "price" : 10000
    },
    {
        "image" : "https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/25800570/2023/12/1/7133535b-9e8b-4afb-ad2f-ebf1b6b0be9b1701415834258-Louis-Philippe-Men-Shirts-2521701415833859-1.jpg",
        "brand" : "Louis Philipe",
        "price" : 12000
    },
      {
        "image" : "https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/18903820/2022/10/4/ab9bcd1d-7a28-4c70-9f6c-3441a6dd1cc91664867119603-Arrow-Men-Solid-Original-Slim-Fit-Formal-Shirt-4381664867119-1.jpg",
        "brand" : "Arrow",
        "price" : 9000
    }
    ,
      {
        "image" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCmagN_JmrX9t-e6ZBMVs-wC8pYAolKIjwYw&s",
        "brand" : "Raymond",
        "price" : 20000
    },
      {
        "image" : "https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/20308266/2022/11/14/d82e01a9-92c2-436d-9b0a-17486929af601668423294153-Arrow-Men-Navy-Blue-Manhattan-Slim-Fit-Solid-Opaque-Formal-S-1.jpg",
        "brand" : "Park Avenue",
        "price" : 8000
    },
      {
        "image" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_NIIwNDLdrqb-FQAsfO3lBWdO3TC-VL-0QA&s",
        "brand" : "Blackberrys",
        "price" : 1200
    },
      {
        "image" : "https://m.media-amazon.com/images/I/51XyRWbR5oL._UY350_.jpg",
        "brand" : "John Players",
        "price" : 11000
    },
      {
        "image" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkqkfIYwEwjoZlavuqd_vP_zf6la10UwK8WQ&sp",
        "brand" : "Biba",
        "price" : 6000
    },
      {
        "image" : "https://www.gritstones.com/cdn/shop/files/PATP2528_2024-07-14T06_29_23.535Z.png?v=1734346349&width=1080",
        "brand" : "Spykar",
        "price" : 8000
    },
      {
        "image" : "https://triprindia.com/cdn/shop/collections/T_-_Shirt.png?v=1730200061",
        "brand" : "Tommy Hilfiger",
        "price" : 5000
    }
]

 var card = myCardDetails.map((ele)=> {
     return `<div class="card-1">
            <div class="image-section">
                <img src=${ele.image} alt="image">
            </div>
            <div class="card-details">
            <div class="brand-section">Brand: ${ele.brand}</div>
            <div class="cost-section">Cost: ${ele.price}</div>
            </div>
        </div>
     `
 } 

)
card=card.join(" ")
var  details=document.getElementsByClassName("parent-card")[0]
details.innerHTML=card;