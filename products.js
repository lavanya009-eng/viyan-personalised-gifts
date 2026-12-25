// EDIT PRODUCTS HERE. price: number in ₹, or null for "Contact for Price". image: e.g. "images/mug.jpg"
const CATS=["Premium Dry Fruit Gift Boxes","Personalised Diaries and Pens","Sweets and Festival Gift Packs","Customised Gift Hampers","Personalised Mugs and Bottles","Keychains and Photo Frames","LED Lamps and Personalised Gifts","Trophies and Mementos","Corporate Welcome Kits","T-shirts and Lanyards","Wedding and Return Gifts"];
const P=(id,name,c,icon,desc,featured,image="")=>({id,name,category:CATS[c],icon,desc,featured,price:null,image});
const PRODUCTS=[
P("dry-fruit-box","Royal Dry Fruit Box",0,"🌰","Assorted dry fruits in a presentation box with your message.",true,"images/dry_fruits.jpg"),
P("diary-pen-set","Name Diary and Pen Set",1,"📔","Diary and pen personalised with a name or logo.",true,"images/diary_pen.jpg"),
P("festival-sweets","Festival Sweet Pack",2,"🍬","Sweets packed for Sankranti, New Year and other festivals.",true,"images/sweets.jpg"),
P("signature-hamper","Signature Gift Hamper",3,"🎁","A hamper built around your budget and occasion.",true,"images/custom_hamper.jpg"),
P("photo-mug","Photo Mug",4,"☕","Ceramic mug printed with your photo or message."),
P("name-bottle","Name Bottle",4,"🍶","Bottle personalised with a name or logo.",false,"images/bottle.jpg"),
P("photo-frame","Photo Frame and Keychain",5,"🖼️","A matching keepsake pair with your photo."),
P("led-lamp","Personalised LED Lamp",6,"💡","Lamp customised with a name or picture."),
P("memento","Event Memento",7,"🏆","For symposiums, hackathons, awards and farewells."),
P("welcome-kit","Employee Welcome Kit",8,"💼","Branded essentials for new joiners.",false,"images/custom_hamper.jpg"),
P("tshirt-lanyard","Event T-shirt and Lanyard",9,"👕","Printed for colleges, teams and conferences."),
P("return-gift","Wedding Return Gift",10,"💐","Thoughtful favours for guests, in bulk.",false,"images/sweets.jpg")];

// Add only genuine feedback, with permission: {text:"...",name:"..."}
const TESTIMONIALS=[];
