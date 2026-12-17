# InvenZ Smart Inventory Management System
## ව්‍යාපෘති යෝජනා පත්‍රය

---

## 1. ව්‍යාපෘති තොරතුරු

| Item | Details |
|---|---|
| ව්‍යාපෘති නම | InvenZ - Smart Inventory Management System |
| සංවර්ධන අරමුණ | Sri Lanka-based SMEs සඳහා වෙළඳ සහ ගබඩා තොග කළමනාකරණය ඩිජිටල්කරණය කිරීම |
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT සහ bcrypt |
| වර්ගය | Web-based Inventory Management System |
| සංවර්ධකයා | [ඔබගේ නම] |
| සුපරීක්ෂකයා | [සුපරීක්ෂකගේ නම] |
| ආයතනය | [ආයතනයේ නම] |
| යවන දිනය | [දිනය] |

---

## 2. හැඳින්වීම

InvenZ යනු කුඩා සහ මධ්‍යම පරිමාණ ව්‍යාපාරවල භාණ්ඩ තොරතුරු, සැපයුම්කරුවන්, තොග මට්ටම්, මිලදී ගැනීම්, විකුණුම් ඇණවුම් සහ වාර්තා කළමනාකරණය කිරීමට නිර්මාණය කරන ලද web-based inventory management system එකකි.

බොහෝ ව්‍යාපාර තවමත් පැතිරුණු Excel ගොනු, handwritten පොත් හෝ නවීන කේතන නොවූ ක්‍රම මගින් පවත්වනු ලැබේ. එමඟින් තොග වැරදි, අතිරික්ත තොග, stock-outs, මන්දගාමී වාර්තා සහ මිනිස් දෝෂයන් ඇති විය හැකිය. InvenZ මෙම ක්‍රියාවලීන් මධ්‍යගත පද්ධතියකට ගෙනැවිත් real-time තොරතුරු ලබා දීම සහ මූලික තීරණ ගැනීමට උපකාර කරයි.

---

## 3. පසුබිම

ශ්‍රී ලාංකික SMEs එකතු කරන, ගබඩා කරන, අලෙවි කරන සහ සැපයුම්කරුවන්ගෙන් භාණ්ඩ මිලදී ගන්නා අතර, බොහෝ විට විසඳුම්ගත නොවන නිරවද්‍ය inventory system එකක් බලාපොරොත්තු වේ.

පුළුල් inventory පද්ධති සැකසීම සංකීර්ණ විය හැකි අතර, අඩු පිරිවැයක් සහ පහසුවෙන් භාවිතා කළ හැකි system අවශ්‍ය විය හැකිය. InvenZ මූලික අංග මත මුලිකත්වය ලබා දී, භාවිතා කරන්නන්ට දත්ත ඉක්මනින් ඇතුළත් කිරීමට, සොයා ගැනීමට සහ වාර්තා කිරීමට පහසු විය යුතුය.

---

## 4. ගැටළු ප්‍රකාශය

- Manual inventory records නිවැරදිව නිරක්ෂණය කිරීම දුෂ්කර වේ.
- Stock මට්ටම් අඩු වූ විට timely alerts නොමැත.
- Products, suppliers, purchase orders සහ sales orders එකම system එකක තිබෙනු ඇත.
- Stock movements සහ adjustments වල සවිස්තරාත්මක ඉතිහාසයක් නිතර නොමැත.
- Role-based users සඳහා සුදුසු access control නොමැති විය හැකිය.
- ව්‍යාපාර තත්ත්වය පිළිබඳ සංක්ෂිප්ත වාර්තා සහ analytics ලබා ගැනීමට අපහසු වේ.

---

## 5. ව්‍යාපෘති අරමුණු

1. භාණ්ඩ න්‍යාදේස, පැතිකඩ, category සහ stock තොරතුරු කළමනාකරණය කිරීම.
2. Secure authentication සහ role-based access control සපයීම.
3. Suppliers සඳහා අදාළ තොරතුරු සහ පසුමතතා තබා ගැනීම.
4. Purchase සහ sales orders කළමනාකරණය කිරීම.
5. Stock adjustments සහ movements නිෂ්පාදනය කිරීම.
6. Low-stock alerts හරහා ආධාරක භාණ්ඩ නැවත සකස් කිරීමට ඇඟවීම.
7. Dashboard, stock, sales, supplier සහ profit වාර්තා ලබා දීම.
8. PDF සහ Excel ආකාරයෙන් වාර්තා නිර්මාණය කිරීම.
9. Responsive සහ ප්‍රවේගවත් user interface එකක් ලබා දීම.

---

## 6. විශේෂිත Objectives

- එක්සත් MySQL database එකක products, users, categories සහ stock දත්ත සුරක්ෂිත කිරීම.
- Admin, Manager සහ Staff භාවිතා කරන්නන් සඳහා authorization-level ලෙස access සීමා කිරීම.
- Stock movement එකතු වූ විට current stock quantity ස්වයංක්‍රීයව යාවත්කාලීන කිරීම.
- Minimum stock level reached වූ අවස්ථාවල low-stock notification දැක්වීම.
- Search, filter සහ category අනුව වාසනාවෙන් දත්ත retrieval කිරීමට පහසුතා සැපයීම.
- PDF සහ Excel report export capabilities එකතු කිරීම.
- Mobile, tablet සහ desktop screen sizes සඳහා responsive interface එකක් සැපයීම.

---

## 7. පරිමාසය

### Core Features

| Module | විස්තරය |
|---|---|
| Authentication | Login, registration, forgot-password සහ role-based access |
| Dashboard | Stock, order සහ sales summary cards, charts සහ recent activity |
| Products | Product add, view, edit, delete, search සහ filter |
| Categories | Product categories create සහ manage කිරීම |
| Suppliers | Supplier details add, view, edit සහ manage කිරීම |
| Stock | Stock quantity view, adjustments සහ stock movement history |
| Purchase Orders | Supplier-to-business purchase orders manage කිරීම |
| Sales Orders | Customer sales orders manage කිරීම |
| Reports | Stock, sales, profit සහ supplier analytics |
| Notifications | Low-stock සහ system notifications |
| Settings | User profile, theme සහ system preferences |

### User Roles

- **Admin:** පද්ධති, භාවිතා කරන්නන් සහ සියලු modules සඳහා full access.
- **Manager:** Inventory, orders, suppliers සහ reports manage කිරීමට expanded access.
- **Staff:** තමන්ට ඉදිරියට පවරා ඇති product සහ stock tasks සඳහා limited access.

---

## 8. Exclusions

පළමු සංවර්ධන අවධියේදී පහත features scope එකට ඇතුළත් නොවේ:

- Native mobile applications
- Multi-warehouse inventory management
- Barcode scanner hardware integration
- Direct payment gateway integration
- Multi-language accounting
- Advanced AI demand forecasting

මෙම features අනාගත සංවර්ධන සඳහා උචිත expansion points ලෙස සලකනු ලැබේ.

---

## 9. පරිශීලක ලක්ෂ්‍යය

Primary users ලෙස පහත භාවිතා කරන්නන් සැලකේ:

- ව්‍යාපාර හිමියන් සහ ගබඩා කළමනාකරුවන්
- Inventory සහ stock officers
- Sales සහ purchase staff
- System administrators

පද්ධතිය පහසු, clear සහ minimum technical knowledge අවශ්‍ය වන්නා සේ සැලසුම් කර ඇත.

---

## 10. තාක්ෂණික සැලසුම

### Frontend

- React.js
- Vite
- React Router
- Context API
- CSS
- Axios
- jsPDF සහ XLSX report/export libraries

### Backend

- Node.js
- Express.js
- JWT authentication
- bcrypt password hashing
- express-validator
- Helmet සහ CORS security middleware

### Database

- MySQL
- Relational tables සහ foreign keys
- Product list database view

### Development Tools

- npm
- Git සහ GitHub
- Visual Studio Code

---

## 11. උසස් මට්ටමේ පද්ධති ගැටළු සැලසුම

Frontend සහ backend REST-based architecture භාවිතා කරයි. React client Express API වෙත HTTP requests යවන අතර Express application authentication, validation සහ database operations හසුරුවයි.

MySQL database එකේ users, products සහ categories වැනි entities සඳහා foreign key relationships භාවිතා කරයි. Role-based middleware protected routes සඳහා ඉල්ලීම් authorise කරයි.

---

## 12. අත්‍යවශ්‍යතාවය එකතු කිරීමේ ක්‍රමය

1. Functional requirements එකතු කිරීම
2. UI wireframes සහ screen flow සකස් කිරීම
3. Database entity relationship සහ tables නිර්මාණය කිරීම
4. Backend REST API routes සහ authentication සකස් කිරීම
5. Frontend components සහ pages implementation කිරීම
6. Frontend-backend integration කිරීම
7. Unit සහ system testing කිරීම
8. Security, usability සහ responsive testing කිරීම
9. Deployment සහ final documentation සකස් කිරීම

---

## 13. පද්ධති පරිණාම තාක්ෂණික ක්‍රමය

මෙම ව්‍යාපෘතිය Agile-style incremental development භාවිතා කරයි.

- Requirements සැකසීම
- Prototype නිර්මාණය
- Sprint-based feature implementation
- Testing
- Feedback සහ refinement

කෙටි development cycles මඟින් වැරදි early stage එකේ හඳුනාගෙන, පවතින වැඩ මත තවත් මොඩියුල් එකතු කිරීම පහසු කරයි.

---

## 14. පර්යේෂණාත්මක ක්‍රම

- Interview/observation: SMEs හි inventory-related ක්‍රියාවලීන් අධ්‍යයනය කිරීම
- Problem analysis: Manual inventory management හි අවශ්‍යතාව සහ අඩුපාඩු හඳුනා ගැනීම
- Existing system comparison: සමාන inventory applications සලකා බැලීම
- Prototype testing: භාවිතා කරන්නන්ට system UI සහ workflows අත්දැකීම
- System testing: Module inputs, errors, authorization සහ reports පරීක්ෂා කිරීම

---

## 15. Testing and Quality Assurance

Testing සඳහා:

- Component testing
- API endpoint testing
- Database integration testing
- Authentication and authorization testing
- Input validation testing
- Responsive UI testing
- Critical path testing
  - Login
  - Product creation
  - Stock adjustment
  - Low-stock alert
  - Order processing
  - Report export

---

## 16. Expected Benefits

- Inventory data centrally manage කළ හැකිය.
- Stock-out සහ overstock risk අඩු වේ.
- Manual records වලද දෝෂ අවම වේ.
- Real-time stock සහ dashboard visibility ලබා ගත හැකිය.
- Supplier, product සහ order records වේගයෙන් search කළ හැකිය.
- Management සඳහා PDF/Excel reports සැකසීම সহজ වේ.
- Staff responsibilities role-based permissions මගින් පහසු වේ.
- ව්‍යාපාර කාලය සහ පරිපාලන කාර්යයන් ඉතිරි කරයි.

---

## 17. Risks and Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Database downtime | System functionality disruption | Backup database, connection error handling |
| Incorrect stock entry | Inaccurate inventory levels | Validation, confirmation and movement history |
| Unauthorized access | Data misuse | JWT, secure passwords and role middleware |
| Scope expansion | Project delays | Prioritize core features |
| Network/device problems | Slow or unavailable access | Clear errors and deployment-ready hosting |
| Data loss | Irrecoverable records | Regular backups and soft validation rules |

---

## 18. Project Timeline

| Week | Activity |
|---|---|
| Week 1 | Requirements analysis and feasibility study |
| Week 2 | UI/UX planning and database design |
| Week 3 | Authentication and user management |
| Week 4 | Product and category modules |
| Week 5 | Supplier and stock modules |
| Week 6 | Purchase and sales order modules |
| Week 7 | Dashboard, reports and notifications |
| Week 8 | Integration and testing |
| Week 9 | Bug fixes and user feedback |
| Week 10 | Deployment and final documentation |

> ඇසින් timeline එක project එකේ නියමිත කාලය අනුව වෙනස් කළ හැකිය.

---

## 19. Estimated Resources

- Computer/laptop
- Internet connection
- Node.js සහ npm
- MySQL Server
- Code editor
- Git and GitHub
- Development/test devices

---

## 20. Estimated Cost

| Resource | Estimated Cost |
|---|---|
| Development software/tools | Open-source / Free |
| Local database server | Free |
| Hosting | [Hosting cost - TBD] |
| Domain name | [Domain cost - TBD] |
| Testing devices | Existing devices / No additional cost |
| **Estimated Total** | **[TBD based on final deployment]** |

---

## 21. Evaluation Criteria

- Requirements සහ objectives සම්පූර්ණ කිරීම
- System usability සහ interface quality
- Database design සහ data integrity
- Authentication සහ role security
- Stock accuracy සහ real-time updates
- Reporting functionality
- Responsive behavior
- Code quality සහ documentation
- Testing coverage සහ error handling
- Deployment readiness

---

## 22. Future Enhancements

- Barcode සහ QR code support
- Dedicated mobile application
- Email/SMS alerts
- Multiple branches and warehouses
- Demand forecasting
- Supplier and customer accounts
- Payment tracking
- Offline mode and synchronization
- Cloud backup
- Third-party ERP/e-commerce integrations

---

## 23. Conclusion

InvenZ inventory process එක සරල, centralized සහ accessible කිරීම සඳහා නිර්මාණය කරන system එකකි. React, Node.js, Express සහ MySQL මත පදනම් වූ architecture එක වෘත්තීය වශයෙන් scalable, secure සහ maintainable development සඳහා හුරුබුහුටි වේ.

මෙම ව්‍යාපෘතිය manual inventory management වල පොදු ගැටළු ඉවත් කර ශ්‍රී ලාංකික SMEs සඳහා දත්ත මත පදනම් වූ තීරණ ගැනීම සහ කාර්යක්ෂම operations සඳහා practical solution එකක් ලබා දීමට අපේක්ෂා කරයි.

---

## 24. References

- React Documentation: https://react.dev/
- Vite Documentation: https://vite.dev/
- Express.js Documentation: https://expressjs.com/
- Node.js Documentation: https://nodejs.org/
- MySQL Documentation: https://dev.mysql.com/doc/
- MDN Web Documentation: https://developer.mozilla.org/

---

## සටහන

සම්පූර්ණ යෝජනා පත්‍රයක් ලෙස භාවිතා කිරීමට, `[ඔබගේ නම]`, `[සුපරීක්ෂකගේ නම]`, `[ආයතනයේ නම]`, `[දිනය]`, timeline සහ cost placeholders විසඳන්න.
