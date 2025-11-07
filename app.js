const app = Vue.createApp({
  data() {
    return {
      showDetails: false,
      edit: false,
      message: 'My Contacts',
      contacts: [                                               //Pulled in most contact details from homework 5//
        {
         name: 'Kemal Aydin',
         email: 'kemal.aydin@franklin.edu',
         phone: "+1 (501) 442-0274",
         age: 44,
         link: "https://www.linkedin.com/in/nicholas-ahlers-aa375a104/"
        },
        {
           name: 'Kemal Aydin',
           email: 'kemal.aydin@franklin.edu',
           phone: "+1 (501) 442-0274",
           age: 44,
           link: "https://www.linkedin.com/in/nicholas-ahlers-aa375a104/"
        },
        {
         name: 'Kemal Aydin',
         email: 'kemal.aydin@franklin.edu',
         phone: "+1 (501) 442-0274",
         age: 44,
         link: "https://www.linkedin.com/in/nicholas-ahlers-aa375a104/"
        },
        {
         name: "Nick Ahlers",
         email: "ahlers03@franklin.edu",
         phone: "+1 (419) 953-2085",
         age: 31,
         link: "https://www.linkedin.com/in/nicholas-ahlers-aa375a104/"
        },
        {
         name: "Bill Johnson",
         email: "william.03.johnson@franklin.edu",
         phone: "+1 (803) 487-9495",
         age: 63,
         link: "https://www.linkedin.com/in/nicholas-ahlers-aa375a104/"
        }

      ]
    }
  }
})

app.mount('#app')
