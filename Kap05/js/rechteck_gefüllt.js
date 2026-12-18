class RechteckGefuellt extends Rechteck {
    constructor(x, y, breite, hoehe, fuellung, rahmenFarbe, rahmenDicke) {
        super(x, y, breite, hoehe);
        this.fuellung = fuellung;
        this.rahmenFarbe = rahmenFarbe;
        this.rahmenDicke = rahmenDicke;
    }
    fuellungFaerben(farbe) { this.fuellung = farbe; }
    rahmenFaerben(farbe) { this.rahmenFarbe = farbe; }
    rahmenSkalieren(faktor) { this.rahmenDicke *= faktor; }

    toString() {
        return `${super.toString()}, Füllung: ${this.fuellung}, Rahmen: ${this.rahmenFarbe}/${this.rahmenDicke}`;
    }
}