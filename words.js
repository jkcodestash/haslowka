// Wbudowane talie haseł. Każda ma 60, 40, 30 albo 20 haseł, bez powtórek między taliami.
// Hasła pomijane po włączeniu „Gra z dziećmi”. Pisownia musi być taka sama jak w taliach.
window.NOT_FOR_KIDS = [
  "Jeffrey Dahmer", "Ted Bundy", "Charles Manson", "Jeffrey Epstein", "Josef Mengele",
  "Adolf Eichmann", "Kuba Rozpruwacz", "Osama bin Laden", "Pablo Escobar", "Nikodem „Nikoś” Skotarczak"
];

window.DECKS = [
  {
    id: "filmy",
    name: "Filmy i seriale",
    words: [
      "Titanic", "Shrek", "Król Lew", "Matrix", "Kiler",
      "Seksmisja", "Miś", "Rejs", "Sami swoi", "Chłopaki nie płaczą",
      "Kevin sam w domu", "Szczęki", "Park Jurajski", "Gwiezdne wojny", "Władca Pierścieni",
      "Dirty Dancing", "Forrest Gump", "Ojciec chrzestny", "Pulp Fiction", "Milczenie owiec",
      "Gladiator", "Incepcja", "Avatar", "Joker", "Barbie",
      "Oppenheimer", "Parasite", "Znachor", "Dzień świra", "Psy",
      "Wesele", "Kler", "Gra o tron", "Breaking Bad", "Squid Game",
      "Stranger Things", "Świat według Kiepskich", "Ranczo", "Czterej pancerni i pies", "Klan"
    ]
  },
  {
    id: "polacy",
    name: "Znani Polacy",
    words: [
      "Robert Lewandowski", "Adam Małysz", "Iga Świątek", "Mariusz Pudzianowski", "Jan Paweł II",
      "Lech Wałęsa", "Maria Skłodowska-Curie", "Mikołaj Kopernik", "Fryderyk Chopin", "Adam Mickiewicz",
      "Józef Piłsudski", "Mieszko I", "Robert Makłowicz", "Magda Gessler", "Krzysztof Ibisz",
      "Kuba Wojewódzki", "Maryla Rodowicz", "Zenek Martyniuk", "Doda", "Dawid Podsiadło",
      "Krystyna Czubówna", "Bogusław Linda", "Cezary Pazura", "Tadeusz Sznuk", "Martyna Wojciechowska",
      "Krzysztof Krawczyk", "Czesław Niemen", "Zbigniew Wodecki", "Edyta Górniak", "Kora",
      "Ryszard Riedel", "Grzegorz Ciechowski", "Violetta Villas", "Beata Kozidrak", "Kayah",
      "Michał Wiśniewski", "Andrzej Wajda", "Zbigniew Boniek", "Kazimierz Deyna", "Stanisław Lem",
      "Kazimierz Górski", "Andrzej Gołota", "Irena Szewińska", "Jerzy Kukuczka", "Wanda Rutkiewicz",
      "Wojciech Jaruzelski", "Edward Gierek", "Jerzy Urban", "Aleksander Kwaśniewski",
      "Hanka Bielicka", "Daniel Olbrychski", "Marek Kondrat", "Janusz Gajos", "Jerzy Stuhr",
      "Bohdan Smoleń", "Zenon Laskowik", "Krystyna Janda", "Adam Słodowy", "Wojciech Mann",
      "Bianka Chajzer"
    ]
  },
  {
    id: "swiat",
    name: "Znani ze świata",
    words: [
      "Albert Einstein", "Napoleon Bonaparte", "Kleopatra", "Juliusz Cezar", "Leonardo da Vinci",
      "Elon Musk", "Donald Trump", "Michael Jackson", "Freddie Mercury", "Taylor Swift",
      "Cristiano Ronaldo", "Leo Messi", "Arnold Schwarzenegger", "Królowa Elżbieta II", "Charlie Chaplin",
      "Madonna", "Elvis Presley", "John Lennon", "Tina Turner", "David Bowie",
      "Mick Jagger", "Elton John", "George Michael", "Kurt Cobain", "Bob Marley",
      "Whitney Houston", "Britney Spears", "Dieter Bohlen", "Samantha Fox", "Sylvester Stallone",
      "Bruce Lee", "Chuck Norris", "Jean-Claude Van Damme", "Bruce Willis", "Tom Cruise",
      "Leonardo DiCaprio", "Julia Roberts", "Marilyn Monroe", "Audrey Hepburn", "Brigitte Bardot",
      "Louis de Funès", "Jean-Paul Belmondo", "Patrick Swayze", "Pamela Anderson", "David Hasselhoff",
      "Alfred Hitchcock", "Diego Maradona", "Pelé", "Michael Jordan", "Mike Tyson",
      "Muhammad Ali", "Michael Schumacher", "Księżna Diana", "Michaił Gorbaczow", "Ronald Reagan",
      "Margaret Thatcher", "Fidel Castro", "Jurij Gagarin", "Neil Armstrong", "Matka Teresa"
    ]
  },
  {
    id: "wyszukiwani",
    name: "Najczęściej wyszukiwani",
    words: [
      "Henryk Sienkiewicz", "Tadeusz Kościuszko", "Jan Kochanowski", "Juliusz Słowacki", "Kazimierz Wielki",
      "Władysław Jagiełło", "Królowa Jadwiga", "Bolesław Chrobry", "Stanisław August Poniatowski", "Roman Polański",
      "Lech Kaczyński", "Mateusz Morawiecki", "Karol Nawrocki", "Rafał Trzaskowski", "Szymon Hołownia",
      "Janusz Korwin-Mikke", "Julia Wieniawa", "Anna Przybylska", "Sanah", "Remigiusz Mróz",
      "Karol III", "Pablo Escobar", "Joe Biden", "Jezus Chrystus", "Sulejman Wspaniały",
      "Cesarzowa Sisi", "Benedykt XVI", "Ariana Grande", "Selena Gomez", "Jennifer Aniston",
      "William Szekspir", "Tom Hanks", "Robin Williams", "Mariah Carey", "Ludwig van Beethoven",
      "Wolfgang Amadeus Mozart", "Marco Polo", "Mojżesz", "Karol Marks", "J.R.R. Tolkien"
    ]
  },
  {
    id: "google1",
    name: "Google świat 1",
    words: [
      "Dolly Parton", "Sydney Sweeney", "Zendaya", "Anne Hathaway", "Olivia Rodrigo",
      "Timothée Chalamet", "Travis Kelce", "Jenna Ortega", "P!nk", "Ana de Armas",
      "Clint Eastwood", "Drake", "Jennifer Lawrence", "Megan Fox", "Patrick Mahomes",
      "Ben Affleck", "Dua Lipa", "Cillian Murphy", "John Travolta", "Paul McCartney",
      "Al Pacino", "Bruce Springsteen", "Elizabeth Taylor", "Kendrick Lamar", "Prince",
      "Robert De Niro", "Bob Dylan", "Jeff Bezos", "Joe Rogan", "Justin Timberlake",
      "Post Malone", "Stephen King", "Amelia Earhart", "Daniel Craig", "Frank Sinatra",
      "Kamala Harris", "Kate Middleton", "Kate Winslet", "Malcolm X", "Książę Harry"
    ]
  },
  {
    id: "google2",
    name: "Google świat 2",
    words: [
      "Quentin Tarantino", "Rosa Parks", "Simone Biles", "Thomas Jefferson", "Virat Kohli",
      "Anna Frank", "Hillary Clinton", "Marlon Brando", "Osama bin Laden", "Shania Twain",
      "Stevie Wonder", "Benjamin Franklin", "Edgar Allan Poe", "Pocahontas", "Rumi",
      "Theodore Roosevelt", "George W. Bush", "James Cook", "James Dean", "J.K. Rowling",
      "Marvin Gaye", "Oscar Wilde", "Stan Lee", "Stanley Kubrick", "Walt Disney",
      "Yoko Ono", "Anna Boleyn", "Coco Chanel", "Grace Kelly", "Homer (poeta)",
      "Jane Austen", "Louis Armstrong", "Maria Magdalena", "Xi Jinping", "Agatha Christie",
      "Ernest Hemingway", "Frank Lloyd Wright", "George Orwell", "Janis Joplin", "John Locke"
    ]
  },
  {
    id: "google3",
    name: "Google świat 3",
    words: [
      "Mark Twain", "Bono", "Carl Gustav Jung", "Charles Dickens", "Konfucjusz",
      "Henry Kissinger", "Malala Yousafzai", "Pol Pot", "Shah Rukh Khan", "Król Salomon",
      "Cyceron", "Howard Hughes", "Maria Stuart", "Mahomet", "Wolter",
      "Amitabh Bachchan", "Dalajlama", "Franz Kafka", "Hernán Cortés", "Jakub (biblijny)",
      "Nefertiti", "The Notorious B.I.G.", "Olivia Newton-John", "Rafael Santi", "Tomasz z Akwinu",
      "Prorok Eliasz", "Francis Bacon", "Friedrich Nietzsche", "F. Scott Fitzgerald", "Lew Trocki",
      "Martin Van Buren", "Siedzący Byk", "Thomas Hobbes", "Twiggy", "Wilhelm Zdobywca",
      "William Wallace", "Albert Camus", "Aleksander Dumas", "Arcyksiążę Franciszek Ferdynand", "Oktawian August"
    ]
  },
  {
    id: "google4",
    name: "Google świat 4",
    words: [
      "Diogenes", "Donatello", "Euklides", "Hans Christian Andersen", "Immanuel Kant",
      "Josef Mengele", "Lord Byron", "Piotr Wielki", "Święty Piotr", "Sun Tzu",
      "Wiktor Hugo", "Adolf Eichmann", "Aśoka", "El Greco", "Hadrian",
      "Henri Matisse", "Jan Kalwin", "Niccolò Machiavelli", "Otto von Bismarck", "Kartezjusz",
      "Święty Józef", "Wergiliusz", "Dante Alighieri", "Édith Piaf", "Erazm z Rotterdamu",
      "Johann Sebastian Bach", "Lew Tołstoj", "Marek Antoniusz", "Nikita Chruszczow", "Saladyn",
      "Simone de Beauvoir", "James Watt", "Judasz Iskariota", "Święty Jerzy", "Wassily Kandinsky",
      "Edgar Degas", "Kim Dzong Il", "Paul Gauguin", "Jaser Arafat", "Franz Liszt"
    ]
  },
  {
    id: "wikiswiat1",
    name: "Wikipedia świat 1",
    words: [
      "Lil Wayne", "Ted Bundy", "Mila Kunis", "Tom Brady", "Jay-Z",
      "Nicki Minaj", "Ryan Reynolds", "John Cena", "Heath Ledger", "Mark Wahlberg",
      "Demi Lovato", "Tom Hardy", "Lali Espósito", "The Undertaker", "Kristen Stewart",
      "Natalie Portman", "Budda (Siddhartha)", "Maryja", "Elżbieta I", "Platon",
      "Jimmy Carter", "Fiodor Dostojewski", "Adam Smith", "Ferdynand Magellan", "Akbar",
      "Awicenna", "Gottfried Wilhelm Leibniz", "Laozi", "Indira Gandhi", "Carl Friedrich Gauss",
      "Święty Paweł", "Jean-Jacques Rousseau", "Mustafa Kemal Atatürk", "Kubilaj-chan", "Vasco da Gama",
      "Blaise Pascal", "Antonio Vivaldi", "Qin Shi Huang", "Johann Wolfgang von Goethe", "Timur Chromy"
    ]
  },
  {
    id: "wikiswiat2",
    name: "Wikipedia świat 2",
    words: [
      "Franciszek Józef I", "Baruch Spinoza", "Al-Chuwarizmi", "Ludwik XVI", "Andrew Jackson",
      "Augustyn z Hippony", "Hipokrates", "Karol Linneusz", "Herodot", "Abraham (biblijny)",
      "Karol I Stuart", "Fibonacci", "Albrecht Dürer", "Piotr Czajkowski", "James Joyce",
      "Sofokles", "Giuseppe Verdi", "Johannes Kepler", "Jan Chrzciciel", "Tales z Miletu",
      "Konstantyn Wielki", "Juliusz Verne", "Richard Wagner", "Mikołaj II", "Molier",
      "Franz Schubert", "Franciszek z Asyżu", "Steven Spielberg", "Miguel de Cervantes", "Marek Aureliusz",
      "Maximilien Robespierre", "Kuba Rozpruwacz", "Nostradamus", "Ramzes II", "Amerigo Vespucci",
      "Kaligula", "Antoine de Saint-Exupéry", "Gabriel García Márquez", "Alain Delon", "Martin Scorsese"
    ]
  },
  {
    id: "wikipolska",
    name: "Wikipedia Polska",
    words: [
      "Księżniczka Małgorzata", "Książę Filip", "Jerzy VI", "Grzegorz Braun", "Witold Pilecki",
      "Nikodem „Nikoś” Skotarczak", "Krzysztof Bosak", "Sławomir Mentzen", "Melania Trump", "Jeffrey Epstein",
      "Leon XIV", "Radosław Sikorski", "Jeffrey Dahmer", "Chada", "Edward VIII",
      "Franciszek Pieczka", "Stepan Bandera", "Królowa Matka Elżbieta", "Beata Szydło", "Grzegorz Krychowiak",
      "Książę William", "Zbigniew Ziobro", "Antoni Macierewicz", "Władysław Kosiniak-Kamysz", "Viki Gabor",
      "Paweł Adamowicz", "Charles Manson", "Jan Kulczyk", "Andrzej Grabowski", "Wisława Szymborska",
      "Ragnar Lodbrok", "Dorota Szelągowska", "Przemysław Czarnek", "Anna Mucha", "Cleo",
      "Patryk Vega", "Mata", "Barbara Nowacka", "Aleksander Milwiw-Baron", "Andrea Bocelli"
    ]
  },
  {
    id: "prl",
    name: "Ludzie PRL-u",
    words: [
      "Władysław Gomułka", "Bolesław Bierut", "Józef Cyrankiewicz", "Czesław Kiszczak", "Piotr Jaroszewicz",
      "Jerzy Popiełuszko", "Anna Walentynowicz", "Jacek Kuroń", "Adam Michnik", "Kardynał Stefan Wyszyński",
      "Ryszard Kukliński", "Gustaw Holoubek", "Zbigniew Cybulski", "Beata Tyszkiewicz", "Pola Raksa",
      "Barbara Brylska", "Roman Wilhelmi", "Wiesław Gołas", "Jan Kobuszewski", "Wojciech Pokora",
      "Stanisław Bareja", "Jeremi Przybora", "Irena Kwiatkowska", "Stanisław Tym", "Jan Pietrzak",
      "Irena Santor", "Mieczysław Fogg", "Jerzy Połomski", "Ewa Demarczyk", "Seweryn Krajewski",
      "Krzysztof Klenczon", "Irena Jarocka", "Zdzisława Sośnicka", "Anna German", "Wojciech Fortuna",
      "Grzegorz Lato", "Jerzy Kulej", "Hubert Wagner", "Tony Halik", "Agnieszka Osiecka"
    ]
  },
  {
    id: "kultowe",
    name: "Kultowe lata 70.–90.",
    words: [
      "Irena Dziedzic", "Edyta Wojtczak", "Bogumiła Wander", "Jan Suzin", "Zygmunt Kałużyński",
      "Bogusław Kaczyński", "Lucjan Kydryński", "Ryszard Szurkowski", "Władysław Kozakiewicz", "Jan Tomaszewski",
      "Dariusz Szpakowski", "Jan Ciszewski", "Izabela Trojanowska", "Urszula Sipińska", "Halina Frąckowiak",
      "Anna Jantar", "Andrzej Rosiewicz", "Franek Kimono", "Shazza", "Marek Kotański",
      "Stan Tymiński", "Wojciech Pijanowski", "Magda Masny", "Jan Himilsbach", "Zdzisław Maklakiewicz",
      "Kalina Jędrusik", "Stanisław Mikulski", "Janusz Rewiński", "Jacek Fedorowicz", "Michalina Wisłocka",
      "MC Hammer", "Vanilla Ice", "Dr. Alban", "Anatolij Kaszpirowski", "David Copperfield",
      "Garri Kasparow", "Björn Borg", "Leonid Breżniew", "Mirosław Hermaszewski", "Maria Czubaszek"
    ]
  },
  {
    id: "lata80a",
    name: "Wspomnienia lat 80. – 1",
    words: [
      "Pszczółka Maja", "Smerfy", "Gumisie", "Rumcajs", "Zaczarowany ołówek",
      "Teleranek", "Tytus, Romek i A'Tomek", "Niewolnica Isaura", "MacGyver", "Alf",
      "Dynastia", "Czterdziestolatek", "Alternatywy 4", "Porucznik Borewicz", "Powrót do przyszłości",
      "Lady Pank", "Papa Dance", "Sandra", "Limahl", "Majka Jeżowska",
      "Guma Donald", "Guma Turbo", "Oranżada w woreczku", "Vibovit", "Saturator",
      "Kartki na mięso", "Pewex", "Meblościanka", "Pralka Frania", "Commodore 64",
      "Rosyjskie jajko", "Kostka Rubika", "Trzepak", "Gra w gumę", "Rower Wigry 3",
      "Klucz na szyi", "Maluch", "Relaksy", "Telefon na żetony", "Płyn Lugola"
    ]
  },
  {
    id: "lata80b",
    name: "Wspomnienia lat 80. – 2",
    words: [
      "Miś Colargol", "Pomysłowy Dobromir", "Krecik", "Muminki", "Kulfon",
      "Kajko i Kokosz", "Drużyna A", "Beverly Hills 90210", "Słoneczny patrol", "E.T.",
      "Pogromcy duchów", "Rambo", "Krokodyl Dundee", "Perfect", "Maanam",
      "Modern Talking", "Sabrina", "Roxette", "New Kids on the Block", "Marek Niedźwiecki",
      "Jerzy Owsiak", "Prince Polo", "Wyrób czekoladopodobny", "Syfon", "Bar mleczny",
      "Papier toaletowy na sznurku", "Ocet na półkach", "Walkman", "Kaseta VHS", "Atari",
      "Paprotka na telewizorze", "Gra w kapsle", "Resoraki", "Fartuszek szkolny", "Złote myśli",
      "Syrenka", "Trabant", "Polonez", "Milicja", "Pochód pierwszomajowy"
    ]
  },
  {
    id: "lata9000",
    name: "Lata 90. i 2000.",
    words: [
      "Liroy", "Peja", "Magik", "Krzysztof Skiba", "Paweł Kukiz",
      "Agnieszka Chylińska", "Justyna Steczkowska", "Mandaryna", "Norbi", "Stachursky",
      "Piotr Rubik", "Hubert Urbański", "Zygmunt Chajzer", "Szymon Majewski", "Ewa Drzyzga",
      "Maciej Orłoś", "Elżbieta Jaworowicz", "Wojciech Cejrowski", "Michał Żebrowski", "Borys Szyc",
      "Otylia Jędrzejczak", "Jerzy Dudek", "Robert Kubica", "Robert Korzeniowski", "Emmanuel Olisadebe",
      "Dariusz Michalczewski", "Justyna Kowalczyk", "Andrzej Lepper", "Renata Beger", "Leszek Miller",
      "Eminem", "50 Cent", "Tupac Shakur", "Snoop Dogg", "Shakira",
      "Jennifer Lopez", "Ricky Martin", "Enrique Iglesias", "Céline Dion", "Robbie Williams",
      "Lady Gaga", "Will Smith", "Jim Carrey", "Johnny Depp", "Brad Pitt",
      "Angelina Jolie", "Keanu Reeves", "Jackie Chan", "Paris Hilton", "Oprah Winfrey",
      "David Beckham", "Zinédine Zidane", "Ronaldinho", "Tiger Woods", "Sven Hannawald",
      "Janne Ahonen", "Bill Clinton", "Monica Lewinsky", "Borys Jelcyn", "Steve Jobs"
    ]
  },
  {
    id: "lata0720",
    name: "Lata 2007–2020",
    words: [
      "Sylwia Grzeszczak", "Ewa Farna", "Margaret", "Kamil Bednarek", "Quebonafide",
      "Taco Hemingway", "Popek", "Sławomir", "Michał Szpak", "Roksana Węgiel",
      "Anna Lewandowska", "Ewa Chodakowska", "Małgorzata Rozenek", "Filip Chajzer", "Marcin Prokop",
      "Friz", "Tomasz Karolak", "Tomasz Kot", "Joanna Krupa", "Kamil Stoch",
      "Agnieszka Radwańska", "Marcin Gortat", "Jakub Błaszczykowski", "Wojciech Szczęsny", "Anita Włodarczyk",
      "Joanna Jędrzejczyk", "Olga Tokarczuk", "Donald Tusk", "Jarosław Kaczyński", "Andrzej Duda",
      "Justin Bieber", "Rihanna", "Beyoncé", "Adele", "Ed Sheeran",
      "Katy Perry", "Miley Cyrus", "Bruno Mars", "Billie Eilish", "Kanye West",
      "Robert Downey Jr.", "Ryan Gosling", "Scarlett Johansson", "Emma Watson", "Jason Statham",
      "Dwayne Johnson", "Kim Kardashian", "Gordon Ramsay", "Benedict Cumberbatch", "Usain Bolt",
      "Neymar", "Zlatan Ibrahimović", "Rafael Nadal", "Roger Federer", "Serena Williams",
      "Conor McGregor", "Mark Zuckerberg", "Greta Thunberg", "Papież Franciszek", "Meghan Markle"
    ]
  },
  {
    id: "historia",
    name: "Historia i polityka",
    words: [
      "Aleksander Wielki", "Neron", "Spartakus", "Sokrates", "Tutanchamon",
      "Hannibal", "Attyla", "Czyngis-chan", "Karol Wielki", "Joanna d'Arc",
      "Krzysztof Kolumb", "Marcin Luter", "Henryk VIII", "Ludwik XIV", "Maria Antonina",
      "Iwan Groźny", "Caryca Katarzyna II", "Galileusz", "George Washington", "Abraham Lincoln",
      "Królowa Wiktoria", "Rasputin", "Włodzimierz Lenin", "Józef Stalin", "Adolf Hitler",
      "Benito Mussolini", "Winston Churchill", "Charles de Gaulle", "Franklin Delano Roosevelt", "Mahatma Gandhi",
      "Mao Zedong", "John F. Kennedy", "Che Guevara", "Martin Luther King", "Nelson Mandela",
      "Władimir Putin", "Barack Obama", "Angela Merkel", "Wołodymyr Zełenski", "Kim Dzong Un"
    ]
  },
  {
    id: "pary",
    name: "Słynne pary",
    words: [
      "Romeo i Julia", "Bonnie i Clyde", "Flip i Flap", "Jaś i Małgosia", "Adam i Ewa",
      "Kain i Abel", "Wilk i Zając", "Tom i Jerry", "Jan III Sobieski i Marysieńka", "Kargul i Pawlak",
      "Asterix i Obelix", "Pinky i Mózg", "Tristan i Izolda", "Don Kichot i Sancho Pansa", "Timon i Pumba",
      "Jacek i Agatka", "Żwirek i Muchomorek", "Piękna i Bestia", "Chip i Dale", "Miki i Minnie",
      "Paweł i Gaweł", "Pat i Mat", "Orfeusz i Eurydyka", "Samson i Dalila", "Romulus i Remus",
      "Thelma i Louise", "Gargamel i Klakier", "Dawid i Goliat", "Lilo i Stitch", "Mulder i Scully"
    ]
  },
  {
    id: "sport",
    name: "Gwiazdy sportu",
    words: [
      "Tomasz Gollob", "Bartosz Zmarzlik", "Jerzy Janowicz", "Hubert Hurkacz", "Piotr Żyła",
      "Dawid Kubacki", "Wilfredo León", "Bartosz Kurek", "Rafał Majka", "Michał Kwiatkowski",
      "Krzysztof Hołowczyc", "Mamed Chalidow", "Tomasz Adamek", "Arkadiusz Milik", "Marcin Najman",
      "Maja Włoszczowska", "Novak Djoković", "Andre Agassi", "Maria Szarapowa", "Steffi Graf",
      "Hulk Hogan", "Michael Phelps", "Carl Lewis", "Artur Boruc", "LeBron James",
      "Shaquille O'Neal", "Kobe Bryant", "Lewis Hamilton", "Ayrton Senna", "Lance Armstrong",
      "Wayne Gretzky", "Kylian Mbappé", "Thierry Henry", "Ronaldo Nazário", "José Mourinho",
      "Gianluigi Buffon", "Erling Haaland", "Witalij Kliczko", "Ołeksandr Usyk", "Floyd Mayweather"
    ]
  },
  {
    id: "nauka",
    name: "Naukowcy i wynalazcy",
    words: [
      "Isaac Newton", "Nikola Tesla", "Karol Darwin", "Thomas Edison", "Stephen Hawking",
      "Archimedes", "Pitagoras", "Arystoteles", "Alfred Nobel", "Ludwik Pasteur",
      "Alexander Fleming", "Alexander Graham Bell", "Bracia Wright", "Johannes Gutenberg", "Zygmunt Freud",
      "Iwan Pawłow", "Alan Turing", "Bill Gates", "Henry Ford", "Zbigniew Religa"
    ]
  },
  {
    id: "youtube",
    name: "YouTuberzy i influencerzy",
    words: [
      "Budda", "Sylwester Wardęga", "Krzysztof Gonciarz", "reZi", "Blowek",
      "Lord Kruszwil", "Wersow", "Tromba", "Natsu", "Julia Żugaj",
      "Fagata", "Lexy Chaplin", "Krzysztof Stanowski", "Red Lipstick Monster", "Maffashion",
      "Jessica Mercedes", "Książulo", "Łatwogang", "Bagi", "Izak",
      "Radek Kotarski", "Martin Stankiewicz", "CeZik", "Gimper", "Kasia Tusk",
      "MrBeast", "PewDiePie", "Logan Paul", "Jake Paul", "KSI",
      "IShowSpeed", "Khaby Lame", "Casey Neistat", "Kylie Jenner", "Chiara Ferragni",
      "Charli D'Amelio", "Addison Rae", "Markiplier", "Ninja", "Mark Rober"
    ]
  },
  {
    id: "mlodziez",
    name: "Młodzieżowa",
    words: [
      "Świnka Peppa", "Tata Świnka", "Kicia Kocia", "Szczerbatek", "Judy Hops",
      "Vaiana", "Bambi", "Oki", "Kinny Zimmer", "Young Leosia",
      "Sobel", "White 2115", "francis", "Fukaj", "Bedoes",
      "Skolim", "Wojan", "Skibidi Toilet", "Tung Tung Tung Sahur", "Tralalero Tralala",
      "Ballerina Cappuccina", "Bombardiro Crocodilo", "Cappuccino Assassino", "Labubu", "Kukiriniarz",
      "Brokuł (fryzura)", "Six seven (67)", "Freddy Fazbear", "Wednesday Addams", "Baby Yoda"
    ]
  },
  {
    id: "memy",
    name: "Polskie memy",
    words: [
      "Nosacz Sundajski", "Janusz i Grażyna", "Seba i Karyna", "Madka z bombelkiem", "Chytra baba z Radomia",
      "Fanatyk wędkarstwa", "Paweł Jumper", "Hardkorowy Koksu", "Ksiądz Natanek", "Testoviron",
      "Klocuch", "Kołcz Majk", "Gracjan Roztocki", "Grażyna Żarko", "Bober",
      "Karol Strasburger", "Krzysztof Rutkowski", "Jola Rutowicz", "Trybson", "Janusz Tracz",
      "Marian Paździoch", "Krzysztof Jarzyna ze Szczecina", "Ojciec Mateusz", "Mały Głód", "Serce i Rozum",
      "San Escobar", "Ostry cień mgły", "Yes, yes, yes!", "Sorry, taki mamy klimat", "Ryszard Petru",
      "Tadeusz Rydzyk", "Ale urwał!", "Jestem hardkorem", "Co ja pacze", "Mięsny jeż",
      "Poka sowę", "Będę grał w grę", "Laguna", "Coo? Proszę", "2137"
    ]
  },
  {
    id: "sztuka",
    name: "Malarze i artyści",
    words: [
      "Jan Matejko", "Stanisław Wyspiański", "Witkacy", "Zdzisław Beksiński", "Tamara Łempicka",
      "Andrzej Mleczko", "Pablo Picasso", "Vincent van Gogh", "Salvador Dalí", "Claude Monet",
      "Frida Kahlo", "Michał Anioł", "Rembrandt", "Andy Warhol", "Banksy",
      "Gustav Klimt", "Edvard Munch", "Sandro Botticelli", "Antoni Gaudí", "Caravaggio"
    ]
  },
  {
    id: "mitologia",
    name: "Mitologia",
    words: [
      "Zeus", "Hera", "Posejdon", "Hades", "Afrodyta",
      "Atena", "Ares", "Apollo", "Hermes", "Dionizos",
      "Herkules", "Achilles", "Odyseusz", "Meduza", "Minotaur",
      "Ikar", "Syzyf", "Prometeusz", "Narcyz", "Thor"
    ]
  },
  {
    id: "gry",
    name: "Postacie z gier",
    words: [
      "Lara Croft", "Sonic", "Pac-Man", "Luigi", "Księżniczka Peach",
      "Bowser", "Yoshi", "Donkey Kong", "Link", "Zelda",
      "Kirby", "Kratos", "Ciri", "Yennefer", "Jaskier",
      "Triss Merigold", "Crash Bandicoot", "Rayman", "Spyro", "Scorpion",
      "Sub-Zero", "Duke Nukem", "Max Payne", "Agent 47", "Master Chief",
      "Solid Snake", "Nathan Drake", "Ezio Auditore", "Arthur Morgan", "Carl Johnson z GTA",
      "Trevor z GTA", "Gordon Freeman", "Steve z Minecrafta", "Creeper", "Bezimienny z Gothica",
      "Diablo", "Johnny Silverhand", "Ellie z The Last of Us", "Ryu ze Street Fightera", "Sim z The Sims"
    ]
  },
  {
    id: "lektury",
    name: "Bohaterowie lektur",
    words: [
      "Zagłoba", "Stanisław Wokulski", "Izabela Łęcka", "Ignacy Rzecki", "Balladyna",
      "Kordian", "Konrad Wallenrod", "Andrzej Kmicic", "Michał Wołodyjowski", "Pippi Pończoszanka",
      "Jan Skrzetuski", "Bohun", "Zbyszko z Bogdańca", "Jurand ze Spychowa", "Danuśka",
      "Staś Tarkowski", "Nel", "Kali", "Janko Muzykant", "Jacek Soplica",
      "Telimena", "Cześnik Raptusiewicz", "Papkin", "Maciej Boryna", "Jagna",
      "Cezary Baryka", "Tomasz Judym", "Alek, Rudy i Zośka", "Mały Książę", "Ania z Zielonego Wzgórza",
      "Makbet", "Hamlet", "Harpagon", "Raskolnikow", "Ebenezer Scrooge",
      "Nemeczek", "Tomek Sawyer", "Robinson Crusoe", "Werter", "Józio z Ferdydurke"
    ]
  },
  {
    id: "herosi",
    name: "Superbohaterowie i fantasy",
    words: [
      "Iron Man", "Kapitan Ameryka", "Czarna Wdowa", "Loki", "Thanos",
      "Doktor Strange", "Groot", "Deadpool", "Wolverine", "Venom",
      "Wonder Woman", "Aquaman", "Flash", "Catwoman", "Harley Quinn",
      "Pingwin", "Frodo Baggins", "Bilbo Baggins", "Aragorn", "Legolas",
      "Sauron", "Harry Potter", "Ron Weasley", "Albus Dumbledore", "Severus Snape",
      "Rubeus Hagrid", "Zgredek", "Luke Skywalker", "Księżniczka Leia", "Han Solo",
      "Chewbacca", "R2-D2", "Obi-Wan Kenobi", "Mandalorianin", "Bella Swan",
      "Edward Cullen", "Jacob Black", "Katniss Everdeen", "Peeta Mellark", "Paul Atryda"
    ]
  },
  {
    id: "fikcyjne",
    name: "Postacie fikcyjne",
    words: [
      "Geralt z Rivii", "Bolek i Lolek", "Reksio", "Koziołek Matołek", "Miś Uszatek",
      "Pan Kleks", "Smok Wawelski", "Ferdek Kiepski", "Adaś Miauczyński", "Janosik",
      "Kapitan Bomba", "Hans Kloss", "Pan Tadeusz", "Baba Jaga", "Święty Mikołaj",
      "Kubuś Puchatek", "Batman", "Spider-Man", "Superman", "Hulk",
      "Darth Vader", "Yoda", "Gandalf", "Gollum", "Hermiona Granger",
      "Lord Voldemort", "Sherlock Holmes", "James Bond", "Indiana Jones", "Jack Sparrow",
      "Terminator", "Drakula", "King Kong", "Pikachu", "Super Mario",
      "SpongeBob", "Homer Simpson", "Kaczor Donald", "Kopciuszek", "Pinokio"
    ]
  }
];
