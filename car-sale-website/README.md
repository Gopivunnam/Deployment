# DriveMarket — Used Car Marketplace

A responsive frontend demo for browsing and selling pre-owned cars.

## Features
- Responsive car marketplace landing page
- Sample vehicle cards with model year, fuel, mileage and asking price
- Brand, budget and fuel filters
- Favourite toggle and listing detail demo notifications
- Sell-your-car enquiry form (client-side demo only)
- Maven WAR packaging for Apache Tomcat deployment

## Technology
- HTML5
- CSS3
- Vanilla JavaScript
- Apache Maven

## Build
Requirements: JDK and Maven. The Maven descriptor is at the repository root (`pom.xml`), while the web application source remains in this folder.

Run these commands from the repository root:

```bash
mvn clean package
```

The WAR artifact is generated at:

```
target/car-sale-website.war
```

Deploy the WAR to a compatible Apache Tomcat server.

## Demo data and limitations
All vehicle listings, prices, mileage values and enquiry interactions are fictional demo content. The enquiry form does not send or store data. No real seller, payment, booking, authentication or vehicle-history service is connected. External photos and fonts require internet access.