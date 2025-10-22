const testimonials = [
    {
        name: "Ralph Mondragon",
        role: "Rupal@20201",
        content: "I was completely lost when my old computer crashed, but Kent's Computers not only recovered my data but also set me up with a new system that's faster and more secure. Their expertise and customer service are truly exceptional; I highly recommend them!",
        image: "face1.jpg",
    },
    {
        name: "Erwin Mandayao",
        role: "Caloocan Boy",
        content: "Kent's Computers built me a custom gaming rig that exceeded all my expectations. The performance is incredible, and the build quality is top-notch. Plus, their after-sales support is fantastic; they're always there to answer my questions. A truly outstanding experience!",
        image: "face2.jpg",
    },
    {
        name: "G Carls",
        role: "YoungStunna G",
        content: "As a small business owner, I rely heavily on my computers. Kent's Computers not only provided me with reliable hardware but also set up a comprehensive network that has streamlined my operations. Their proactive maintenance and support have been invaluable in preventing downtime. I couldn't be happier with their services.",
        image: "face3.jpg",
    },
    {
        name: "Boyet",
        role: "Chilli Garlic Supplier",
        content: "I've been a customer of Kent's Computers for years, and they've consistently provided me with excellent service. From helping me choose the right laptop to troubleshooting technical issues, their team is always knowledgeable, friendly, and responsive. I trust them implicitly with all my computer needs.",
        image: "face4.jpg",
    },
    {
        name: "Josh Mahiwaga",
        role: "Founder Of Shembot",
        content: "I'm not a tech-savvy person, but Kent's Computers made the process of upgrading my home computer system incredibly easy. They took the time to understand my needs and recommend the perfect solution. Their installation and training were thorough, and I now feel confident using my new system. Thank you, Kent's Computers!",
        image: "face5.jpg",
    },

];

const createTestimonialsCard = (testimonial) => {
    return `
        <div class="card">
            <div class="profile">
                <img src="${testimonial.image}" alt="${testimonial.name}">
                <div>
                    <div class="name">${testimonial.name}</div>
                    <div class="role">${testimonial.role}</div>
                </div>
            </div>
            <div class="content">${testimonial.content}</div>
        </div>
    `;
}; 

const populateColumn = (columnId) => {
    const column = document.getElementById(columnId);

    [...testimonials, ...testimonials].forEach(testimonial => {
        column.innerHTML += createTestimonialsCard(testimonial);
    });
};

testimonials.sort(() => Math.random() - 0.5);
populateColumn("column1");
testimonials.sort(() => Math.random() - 0.5);
populateColumn("column2");
testimonials.sort(() => Math.random() - 0.5);
populateColumn("column3"); 