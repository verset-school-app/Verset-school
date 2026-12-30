import re
# Pages légales de Verset School (FR / EN / ES), générées à la racine par build.py :
# confidentialite.html, conditions.html, mentions.html, credits.html.
# Les champs que seul l'éditeur connaît portent le repère [À COMPLÉTER] (liste dans LIVRAISON.md).
import os, html as H
UPDATED={'fr':'26 décembre 2026','en':'26 December 2026','es':'26 de diciembre de 2026'}
TODO='<mark>[À COMPLÉTER]</mark>'
MAIL='<a href="mailto:witnessfactory.brand@gmail.com">witnessfactory.brand@gmail.com</a>'
HOST={'fr':'GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
      'en':'GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.',
      'es':'GitHub, Inc. (servicio GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos.'}
PAGES=['confidentialite','conditions','mentions','credits']
NAV={'fr':['Confidentialité','Conditions','Mentions légales','Crédits'],'en':['Privacy','Terms','Legal notice','Credits'],'es':['Privacidad','Condiciones','Aviso legal','Créditos']}
UI={'fr':('Dernière mise à jour : ','Retour à Verset School','Langue'),'en':('Last updated: ','Back to Verset School','Language'),'es':('Última actualización: ','Volver a Verset School','Idioma')}

def S(t,*ps): return '<h2>'+t+'</h2>'+''.join(p if p.startswith('<') else '<p>'+p+'</p>' for p in ps)
def L(*items): return '<ul>'+''.join('<li>'+i+'</li>' for i in items)+'</ul>'

C={}
C['confidentialite']={
'fr':('Politique de confidentialité',
 '<p class="card"><b>En bref :</b> pas de publicité, pas de revente de données. Sans compte, ta progression reste sur ton téléphone. Les fonctions en ligne (amis, groupes, défis, compte) envoient seulement ce qui est nécessaire à leur fonctionnement, et tu peux tout supprimer depuis l\'appli.</p>'
 +S('Responsable du traitement','Witness Factory, éditeur de Verset School. Coordonnées complètes dans les <a href="mentions.html">mentions légales</a>. Contact : '+MAIL+'.')
 +S('Sur ton téléphone seulement','Sans compte, ces informations restent dans la mémoire de ton navigateur et ne nous sont jamais envoyées :',
   L('ton prénom, si tu l\'indiques ;','ta progression : versets appris, révisions, points, badges, résultats ;','tes notes, ton journal de prière et tes réglages (langue, sons, rappel, mode enfants).'),
   'Pour les effacer, supprime les données du site dans ton navigateur ou désinstalle l\'application. Le « code de sauvegarde » est créé sur ton téléphone : c\'est toi qui choisis où le coller.')
 +S('Fonctions en ligne (si tu les actives)','Quand tu actives « Mes amis », un groupe en ligne ou un compte, ces données sont enregistrées chez notre sous-traitant Google Firebase :',
   L('un identifiant technique anonyme, ton code ami et, si tu en choisis un, ton pseudo ;','ton profil public : prénom, série de jours, points, nombre de versets maîtrisés ;','tes amis, les messages échangés (encouragements, versets envoyés, résultats), tes défis et leurs scores ;','dans un groupe : ton prénom, ta place, tes points et tes défis ;','avec un compte : ton adresse e-mail, ton mot de passe (conservé chiffré par Google, jamais lisible par nous) et une sauvegarde de ta progression, de tes notes et de ton journal.'),
   'Ton e-mail n\'est jamais montré aux autres joueurs. Le pseudo ne se cherche qu\'en entier : personne ne peut afficher la liste des joueurs.')
 +S('Pourquoi et sur quelle base','<b>Fonctions en ligne et compte</b> : pour te permettre de jouer avec tes amis et de retrouver ta progression ; base légale : l\'exécution des <a href="conditions.html">conditions d\'utilisation</a> que tu acceptes en les activant (article 6.1.b du RGPD).',
   '<b>Statistiques anonymes et sécurité</b> : pour savoir si l\'appli est utile, l\'améliorer et empêcher la triche ; base légale : notre intérêt légitime (article 6.1.f du RGPD).')
 +S('Sous-traitants et services utilisés',
   L('<b>Google Firebase</b> (Google Ireland Ltd, Google LLC) : connexion et base de données, hébergée en Europe (région eur3). Google peut traiter certaines données aux États-Unis, dans le cadre du Data Privacy Framework UE-États-Unis et des clauses contractuelles types.',
     '<b>GoatCounter</b> : statistiques de visite sans cookie et sans suivi d\'un site à l\'autre (page vue, type de navigateur, taille d\'écran, pays approximatif, quelques actions anonymes comme « révision »). Selon son éditeur, l\'adresse IP n\'est pas conservée.',
     '<b>PeerJS</b> (serveur public 0.peerjs.com) : met deux téléphones en relation pour un duel en direct. La partie passe ensuite directement d\'un téléphone à l\'autre ; chacun voit l\'adresse internet de l\'autre, comme lors d\'un appel vidéo.',
     '<b>GitHub Pages</b> (hébergeur) et <b>jsDelivr</b> (bibliothèque PeerJS) : ces services reçoivent ton adresse IP quand l\'appli se charge, comme pour tout site internet.'),
   'Certains boutons ouvrent d\'autres services (BibleGateway, ton agenda) : leurs propres règles s\'appliquent.')
 +S('Durée de conservation',
   L('Sur ton téléphone : jusqu\'à ce que tu les effaces.','En ligne : tant que tu utilises les fonctions en ligne, jusqu\'à ce que tu les supprimes. L\'appli ne garde que tes 40 derniers messages ; les invitations aux duels en direct expirent après 2 minutes.','Compte : jusqu\'à sa suppression par toi, ou sur demande par e-mail.'))
 +S('Tes droits','Tu peux accéder à tes données, les corriger, les effacer, les récupérer (portabilité), t\'opposer à un traitement ou le limiter.',
   L('Corriger : change ton prénom ou ton pseudo dans l\'appli.','Récupérer : « Copier mon code » (Réglages › Sauvegarde) contient toute ta progression.','Effacer : Réglages › Mon compte › « Supprimer mon compte » (ou « Supprimer mes données en ligne ») efface ton profil, tes amis, tes messages, ta place dans le groupe, ta sauvegarde, ton code et ton compte.'),
   'Pour toute autre demande, écris à '+MAIL+'. Nous répondons sous un mois. Tu peux aussi adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>) ou à l\'autorité de protection des données de ton pays.')
 +S('Enfants et mode enfants','Le mode enfants n\'envoie aucune donnée en plus. <b>Avant 15 ans</b> (ou l\'âge fixé par la loi de ton pays), les fonctions en ligne et la création d\'un compte demandent l\'accord d\'un parent, qui peut les utiliser avec l\'enfant. Un parent peut demander à tout moment l\'effacement des données de son enfant, depuis l\'appli ou par e-mail.')
 +S('Sécurité','Les échanges sont chiffrés (HTTPS). Des règles d\'accès empêchent un joueur de lire la sauvegarde d\'un autre ou de modifier ses scores. Aucune clé secrète n\'est stockée dans l\'appli.')
 +S('Modifications','Si cette politique change, la date en haut de la page est mise à jour.')),
'en':('Privacy policy',
 '<p class="card"><b>In short:</b> no ads, no selling of data. Without an account, your progress stays on your phone. Online features (friends, groups, challenges, account) only send what they need to work, and you can delete everything from the app.</p>'
 +S('Data controller','Witness Factory, publisher of Verset School. Full details in the <a href="mentions.html">legal notice</a>. Contact: '+MAIL+'.')
 +S('On your phone only','Without an account, this information stays in your browser\'s storage and is never sent to us:',
   L('your first name, if you enter it;','your progress: verses learned, reviews, points, badges, results;','your notes, your prayer journal and your settings (language, sounds, reminder, kids mode).'),
   'To erase it, clear the site data in your browser or uninstall the app. The "backup code" is created on your phone: you decide where to paste it.')
 +S('Online features (if you turn them on)','When you turn on "My friends", an online group or an account, this data is stored by our processor Google Firebase:',
   L('an anonymous technical ID, your friend code and, if you choose one, your username;','your public profile: first name, day streak, points, number of verses mastered;','your friends, the messages exchanged (encouragements, verses sent, results), your challenges and their scores;','in a group: your first name, your place, your points and your challenges;','with an account: your email address, your password (kept encrypted by Google, never readable by us) and a backup of your progress, notes and journal.'),
   'Your email is never shown to other players. A username can only be found by typing it in full: nobody can list the players.')
 +S('Why, and on what legal basis','<b>Online features and account</b>: to let you play with your friends and get your progress back; legal basis: performance of the <a href="conditions.html">terms of use</a> you accept by turning them on (Article 6(1)(b) GDPR).',
   '<b>Anonymous statistics and security</b>: to know whether the app is useful, improve it and prevent cheating; legal basis: our legitimate interest (Article 6(1)(f) GDPR).')
 +S('Processors and services used',
   L('<b>Google Firebase</b> (Google Ireland Ltd, Google LLC): sign-in and database, hosted in Europe (eur3 region). Google may process some data in the United States, under the EU-US Data Privacy Framework and standard contractual clauses.',
     '<b>GoatCounter</b>: visit statistics without cookies and without tracking across sites (page viewed, browser type, screen size, approximate country, a few anonymous actions such as "review"). According to its publisher, the IP address is not stored.',
     '<b>PeerJS</b> (public server 0.peerjs.com): connects two phones for a live duel. The game then goes directly from one phone to the other; each sees the other\'s internet address, as in a video call.',
     '<b>GitHub Pages</b> (host) and <b>jsDelivr</b> (PeerJS library): these services receive your IP address when the app loads, as with any website.'),
   'Some buttons open other services (BibleGateway, your calendar): their own rules apply.')
 +S('How long we keep it',
   L('On your phone: until you erase it.','Online: as long as you use the online features, until you delete them. The app keeps only your last 40 messages; live duel invitations expire after 2 minutes.','Account: until you delete it, or on request by email.'))
 +S('Your rights','You can access, correct, erase and retrieve (portability) your data, and object to or restrict its processing.',
   L('Correct: change your first name or username in the app.','Retrieve: "Copy my code" (Settings › Backup) contains all your progress.','Erase: Settings › My account › "Delete my account" (or "Delete my online data") erases your profile, friends, messages, group place, backup, code and account.'),
   'For any other request, write to '+MAIL+'. We reply within one month. You can also complain to the French data protection authority, the CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>), or to the authority in your country.')
 +S('Children and kids mode','Kids mode sends no extra data. <b>Under 15</b> (or the age set by law in your country), online features and creating an account require a parent\'s consent; the parent can use them with the child. A parent can ask at any time for their child\'s data to be erased, from the app or by email.')
 +S('Security','Connections are encrypted (HTTPS). Access rules stop a player from reading another player\'s backup or changing their scores. No secret key is stored in the app.')
 +S('Changes','If this policy changes, the date at the top of the page is updated.')),
'es':('Política de privacidad',
 '<p class="card"><b>En resumen:</b> sin publicidad y sin venta de datos. Sin cuenta, tu progreso se queda en tu teléfono. Las funciones en línea (amigos, grupos, desafíos, cuenta) solo envían lo necesario para funcionar, y puedes borrarlo todo desde la aplicación.</p>'
 +S('Responsable del tratamiento','Witness Factory, editor de Verset School. Datos completos en el <a href="mentions.html">aviso legal</a>. Contacto: '+MAIL+'.')
 +S('Solo en tu teléfono','Sin cuenta, esta información se queda en la memoria de tu navegador y nunca se nos envía:',
   L('tu nombre, si lo indicas;','tu progreso: versículos aprendidos, repasos, puntos, insignias, resultados;','tus notas, tu diario de oración y tus ajustes (idioma, sonidos, recordatorio, modo niños).'),
   'Para borrarla, elimina los datos del sitio en tu navegador o desinstala la aplicación. El «código de copia» se crea en tu teléfono: tú decides dónde pegarlo.')
 +S('Funciones en línea (si las activas)','Cuando activas «Mis amigos», un grupo en línea o una cuenta, estos datos se guardan en nuestro encargado del tratamiento Google Firebase:',
   L('un identificador técnico anónimo, tu código de amigo y, si eliges uno, tu apodo;','tu perfil público: nombre, racha de días, puntos, número de versículos dominados;','tus amigos, los mensajes intercambiados (ánimos, versículos enviados, resultados), tus desafíos y sus puntuaciones;','en un grupo: tu nombre, tu puesto, tus puntos y tus desafíos;','con una cuenta: tu correo electrónico, tu contraseña (guardada cifrada por Google, nunca legible por nosotros) y una copia de tu progreso, tus notas y tu diario.'),
   'Tu correo nunca se muestra a los demás jugadores. Un apodo solo se encuentra escribiéndolo completo: nadie puede ver la lista de jugadores.')
 +S('Para qué y con qué base legal','<b>Funciones en línea y cuenta</b>: para que juegues con tus amigos y recuperes tu progreso; base legal: la ejecución de las <a href="conditions.html">condiciones de uso</a> que aceptas al activarlas (artículo 6.1.b del RGPD).',
   '<b>Estadísticas anónimas y seguridad</b>: para saber si la aplicación es útil, mejorarla e impedir las trampas; base legal: nuestro interés legítimo (artículo 6.1.f del RGPD).')
 +S('Encargados y servicios utilizados',
   L('<b>Google Firebase</b> (Google Ireland Ltd, Google LLC): inicio de sesión y base de datos, alojada en Europa (región eur3). Google puede tratar algunos datos en Estados Unidos, en el marco del Data Privacy Framework UE-EE. UU. y de las cláusulas contractuales tipo.',
     '<b>GoatCounter</b>: estadísticas de visitas sin cookies y sin seguimiento entre sitios (página vista, tipo de navegador, tamaño de pantalla, país aproximado, algunas acciones anónimas como «repaso»). Según su editor, la dirección IP no se conserva.',
     '<b>PeerJS</b> (servidor público 0.peerjs.com): conecta dos teléfonos para un duelo en directo. Después, la partida pasa directamente de un teléfono a otro; cada uno ve la dirección de internet del otro, como en una videollamada.',
     '<b>GitHub Pages</b> (alojamiento) y <b>jsDelivr</b> (biblioteca PeerJS): estos servicios reciben tu dirección IP cuando se carga la aplicación, como en cualquier sitio web.'),
   'Algunos botones abren otros servicios (BibleGateway, tu calendario): se aplican sus propias normas.')
 +S('Tiempo de conservación',
   L('En tu teléfono: hasta que la borres.','En línea: mientras uses las funciones en línea, hasta que las elimines. La aplicación solo guarda tus 40 últimos mensajes; las invitaciones a duelos en directo caducan a los 2 minutos.','Cuenta: hasta que la elimines, o a petición por correo.'))
 +S('Tus derechos','Puedes acceder a tus datos, rectificarlos, suprimirlos, recuperarlos (portabilidad), oponerte a su tratamiento o limitarlo.',
   L('Rectificar: cambia tu nombre o tu apodo en la aplicación.','Recuperar: «Copiar mi código» (Ajustes › Copia de seguridad) contiene todo tu progreso.','Suprimir: Ajustes › Mi cuenta › «Eliminar mi cuenta» (o «Eliminar mis datos en línea») borra tu perfil, tus amigos, tus mensajes, tu puesto en el grupo, tu copia, tu código y tu cuenta.'),
   'Para cualquier otra solicitud, escribe a '+MAIL+'. Respondemos en el plazo de un mes. También puedes reclamar ante la autoridad francesa CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>) o ante la de tu país (en España, la AEPD).')
 +S('Niños y modo niños','El modo niños no envía ningún dato adicional. <b>Antes de los 14 años en España</b> (15 en Francia, o la edad que fije la ley de tu país), las funciones en línea y la creación de una cuenta requieren el permiso de un padre o madre, que puede usarlas con el niño. Un padre o madre puede pedir en cualquier momento que se borren los datos de su hijo, desde la aplicación o por correo.')
 +S('Seguridad','Las conexiones están cifradas (HTTPS). Unas reglas de acceso impiden que un jugador lea la copia de otro o cambie sus puntuaciones. La aplicación no guarda ninguna clave secreta.')
 +S('Cambios','Si esta política cambia, se actualiza la fecha al principio de la página.')),
}
C['conditions']={
'fr':('Conditions d\'utilisation',
 S('Objet','Verset School aide à mémoriser des versets de la Bible (Louis Segond 1910) par des révisions, des jeux et des défis. En utilisant l\'appli, tu acceptes ces conditions. Les fonctions en ligne et le compte demandent de les accepter expressément.')
 +S('Version d\'essai et prix','L\'appli est gratuite pendant la version d\'essai. Si des options payantes sont proposées plus tard, leur prix et leur contenu seront indiqués clairement avant tout paiement, et rien ne sera facturé sans ton accord.')
 +S('Compte et fonctions en ligne','Tout marche sans compte. Avec un compte, tu dois donner une adresse e-mail valide et garder ton mot de passe secret. Avant 15 ans, l\'accord d\'un parent est nécessaire. Tu peux supprimer ton compte à tout moment depuis l\'appli.')
 +S('Respect des autres',L('Choisis un prénom et un pseudo corrects : pas d\'insulte, pas de nom trompeur, pas d\'usurpation.','Les défis se jouent honnêtement : la triche (scores modifiés, comptes multiples pour gagner des places) est interdite.','N\'utilise pas l\'appli pour harceler, pour envoyer des messages non sollicités ou pour nuire à son fonctionnement.'),
   'En cas d\'abus, l\'éditeur peut retirer un pseudo, un joueur d\'un classement ou supprimer un compte. Le responsable d\'un groupe d\'église peut aussi désactiver le défi Couronne de son classement.')
 +S('Contenus','Les versets sont tirés de la Bible Louis Segond 1910, texte du domaine public, vérifié sur une source publique. Les notes de contexte et les propositions de prière sont des aides à la méditation : elles ne remplacent ni la lecture complète de la Bible ni l\'accompagnement d\'une église. Les promesses bibliques sont présentées avec leur contexte et leurs conditions.')
 +S('Propriété intellectuelle','Le code, le design, les jeux, les textes de l\'appli, les enregistrements de la voix et la musique appartiennent à Witness Factory ou sont utilisés sous licence (voir les <a href="credits.html">crédits</a>). Tu peux partager des versets et des images de versets créés avec l\'appli ; tu ne peux pas copier ou revendre l\'appli elle-même.')
 +S('Disponibilité et responsabilité','Nous faisons de notre mieux pour que l\'appli fonctionne bien, mais elle peut être interrompue (mise à jour, panne d\'un service, absence de réseau). Garde une sauvegarde de ta progression. L\'éditeur n\'est pas responsable des services tiers ouverts par un lien.')
 +S('Modifications et droit applicable','Ces conditions peuvent évoluer ; la date en haut de la page est alors mise à jour. Elles sont soumises au droit français. En cas de désaccord, écris-nous d\'abord à '+MAIL+' pour trouver une solution amiable ; si tu es consommateur, tu peux aussi recourir gratuitement à un médiateur de la consommation.')),
'en':('Terms of use',
 S('Purpose','Verset School helps you memorise Bible verses (Louis Segond 1910 in French, King James in English, Reina-Valera 1909 in Spanish) through reviews, games and challenges. By using the app, you accept these terms. Online features and the account require you to accept them explicitly.')
 +S('Trial version and prices','The app is free during the trial version. If paid options are offered later, their price and content will be shown clearly before any payment, and nothing will be charged without your consent.')
 +S('Account and online features','Everything works without an account. With an account, you must give a valid email address and keep your password secret. Under 15, a parent\'s consent is required. You can delete your account at any time from the app.')
 +S('Respect for others',L('Choose a decent first name and username: no insults, no misleading names, no impersonation.','Challenges are played honestly: cheating (changed scores, multiple accounts to climb rankings) is forbidden.','Do not use the app to harass, to send unsolicited messages or to disrupt how it works.'),
   'In case of abuse, the publisher may remove a username, remove a player from a ranking or delete an account. A church group leader can also turn off the Crown challenge in their ranking.')
 +S('Content','The French verses come from the Louis Segond 1910 Bible, a public domain text checked against a public source. Context notes and prayer suggestions are aids for meditation: they do not replace reading the whole Bible or the support of a church. Biblical promises are shown with their context and conditions.')
 +S('Intellectual property','The code, design, games, app texts, voice recordings and music belong to Witness Factory or are used under licence (see the <a href="credits.html">credits</a>). You may share verses and verse images made with the app; you may not copy or resell the app itself.')
 +S('Availability and liability','We do our best for the app to work well, but it may be interrupted (update, outage of a service, no network). Keep a backup of your progress. The publisher is not responsible for third-party services opened through a link.')
 +S('Changes and governing law','These terms may change; the date at the top of the page is then updated. They are governed by French law. In case of disagreement, first write to us at '+MAIL+' to find an amicable solution; consumers may also use a consumer mediator free of charge.')),
'es':('Condiciones de uso',
 S('Objeto','Verset School ayuda a memorizar versículos de la Biblia (Louis Segond 1910 en francés, King James en inglés, Reina-Valera 1909 en español) con repasos, juegos y desafíos. Al usar la aplicación, aceptas estas condiciones. Las funciones en línea y la cuenta requieren que las aceptes expresamente.')
 +S('Versión de prueba y precios','La aplicación es gratuita durante la versión de prueba. Si más adelante se ofrecen opciones de pago, su precio y su contenido se indicarán claramente antes de cualquier pago, y no se cobrará nada sin tu consentimiento.')
 +S('Cuenta y funciones en línea','Todo funciona sin cuenta. Con una cuenta, debes dar un correo válido y mantener tu contraseña en secreto. Antes de los 14 años en España (15 en Francia), se necesita el permiso de un padre o madre. Puedes eliminar tu cuenta en cualquier momento desde la aplicación.')
 +S('Respeto a los demás',L('Elige un nombre y un apodo correctos: sin insultos, sin nombres engañosos, sin suplantación.','Los desafíos se juegan con honradez: las trampas (puntuaciones alteradas, varias cuentas para subir puestos) están prohibidas.','No uses la aplicación para acosar, enviar mensajes no solicitados o perjudicar su funcionamiento.'),
   'En caso de abuso, el editor puede retirar un apodo, sacar a un jugador de una clasificación o eliminar una cuenta. El responsable de un grupo de iglesia también puede desactivar el desafío Corona de su clasificación.')
 +S('Contenidos','Los versículos en francés proceden de la Biblia Louis Segond 1910, texto de dominio público verificado en una fuente pública. Las notas de contexto y las propuestas de oración son ayudas para la meditación: no sustituyen la lectura completa de la Biblia ni el acompañamiento de una iglesia. Las promesas bíblicas se presentan con su contexto y sus condiciones.')
 +S('Propiedad intelectual','El código, el diseño, los juegos, los textos de la aplicación, las grabaciones de voz y la música pertenecen a Witness Factory o se usan con licencia (ver los <a href="credits.html">créditos</a>). Puedes compartir versículos e imágenes de versículos creadas con la aplicación; no puedes copiar ni revender la aplicación.')
 +S('Disponibilidad y responsabilidad','Hacemos lo posible para que la aplicación funcione bien, pero puede interrumpirse (actualización, caída de un servicio, falta de red). Guarda una copia de tu progreso. El editor no es responsable de los servicios de terceros abiertos mediante un enlace.')
 +S('Cambios y ley aplicable','Estas condiciones pueden cambiar; en ese caso se actualiza la fecha al principio de la página. Se rigen por la ley francesa. En caso de desacuerdo, escríbenos primero a '+MAIL+' para buscar una solución amistosa; si eres consumidor, también puedes recurrir gratuitamente a un mediador de consumo.')),
}
C['mentions']={
'fr':('Mentions légales',
 S('Éditeur','<b>Witness Factory</b>',L('Forme juridique : '+TODO,'Adresse : '+TODO,'Numéro SIREN / RCS : '+TODO,'Directeur ou directrice de la publication : '+TODO,'Contact : '+MAIL))
 +S('Hébergeur',HOST['fr'])
 +S('Services techniques','Connexion et base de données : Google Firebase (Google Ireland Ltd, Gordon House, Barrow Street, Dublin 4, Irlande). Détails dans la <a href="confidentialite.html">politique de confidentialité</a>.')
 +S('Propriété intellectuelle','Voir les <a href="conditions.html">conditions d\'utilisation</a> et les <a href="credits.html">crédits</a>.')),
'en':('Legal notice',
 S('Publisher','<b>Witness Factory</b>',L('Legal form: '+TODO,'Address: '+TODO,'Company number (SIREN / RCS): '+TODO,'Publication director: '+TODO,'Contact: '+MAIL))
 +S('Host',HOST['en'])
 +S('Technical services','Sign-in and database: Google Firebase (Google Ireland Ltd, Gordon House, Barrow Street, Dublin 4, Ireland). Details in the <a href="confidentialite.html">privacy policy</a>.')
 +S('Intellectual property','See the <a href="conditions.html">terms of use</a> and the <a href="credits.html">credits</a>.')),
'es':('Aviso legal',
 S('Editor','<b>Witness Factory</b>',L('Forma jurídica: '+TODO,'Dirección: '+TODO,'Número SIREN / RCS: '+TODO,'Director o directora de la publicación: '+TODO,'Contacto: '+MAIL))
 +S('Alojamiento',HOST['es'])
 +S('Servicios técnicos','Inicio de sesión y base de datos: Google Firebase (Google Ireland Ltd, Gordon House, Barrow Street, Dublín 4, Irlanda). Detalles en la <a href="confidentialite.html">política de privacidad</a>.')
 +S('Propiedad intelectual','Ver las <a href="conditions.html">condiciones de uso</a> y los <a href="credits.html">créditos</a>.')),
}
UBS='<a href="https://github.com/BibleCorps/FRA-B-LSG1910-PD-UBS" target="_blank" rel="noopener">BibleCorps / UBS</a>'
OFL='<a href="https://openfontlicense.org" target="_blank" rel="noopener">SIL Open Font License 1.1</a>'
C['credits']={
'fr':('Crédits et licences',
 S('Textes bibliques',L('<b>Louis Segond 1910</b> (français) : domaine public. Chaque verset est vérifié sur la source publique '+UBS+'.','<b>King James Version</b> (anglais) : domaine public (au Royaume-Uni, droits de la Couronne).','<b>Reina-Valera 1909</b> (espagnol) : domaine public.'))
 +S('Voix et musique',L('Lecture des versets : voix « Étienne », générée avec ElevenLabs et utilisée sous la licence de l\'abonnement de l\'éditeur.','Musique du temps de prière : instrumental original créé avec ElevenLabs Music.','Si un fichier manque, la voix du téléphone prend le relais.'))
 +S('Polices',L('<b>Nunito</b> (Vernon Adams, Jacques Le Bailly) : '+OFL+'.','<b>Literata</b> (TypeTogether) : '+OFL+'.','Les fichiers des polices sont hébergés sur le site, avec leur licence (dossier fonts).'))
 +S('Logiciels et services',L('<b>PeerJS</b> : licence MIT.','<b>Google Firebase</b>, <b>GoatCounter</b>, <b>GitHub Pages</b> : services utilisés selon leurs conditions.'))
 +S('Application','Code, design, jeux, icônes et textes : Witness Factory. Notes de contexte à faire relire par un pasteur avant une diffusion large.')),
'en':('Credits and licences',
 S('Bible texts',L('<b>Louis Segond 1910</b> (French): public domain. Every verse is checked against the public source '+UBS+'.','<b>King James Version</b> (English): public domain (Crown rights in the United Kingdom).','<b>Reina-Valera 1909</b> (Spanish): public domain.'))
 +S('Voice and music',L('Verse reading: the "Étienne" voice, generated with ElevenLabs and used under the publisher\'s subscription licence.','Prayer time music: original instrumental made with ElevenLabs Music.','If a file is missing, the phone\'s own voice takes over.'))
 +S('Fonts',L('<b>Nunito</b> (Vernon Adams, Jacques Le Bailly): '+OFL+'.','<b>Literata</b> (TypeTogether): '+OFL+'.','The font files are hosted on the site, with their licence (fonts folder).'))
 +S('Software and services',L('<b>PeerJS</b>: MIT licence.','<b>Google Firebase</b>, <b>GoatCounter</b>, <b>GitHub Pages</b>: services used under their terms.'))
 +S('App','Code, design, games, icons and texts: Witness Factory.')),
'es':('Créditos y licencias',
 S('Textos bíblicos',L('<b>Louis Segond 1910</b> (francés): dominio público. Cada versículo se verifica en la fuente pública '+UBS+'.','<b>King James Version</b> (inglés): dominio público (derechos de la Corona en el Reino Unido).','<b>Reina-Valera 1909</b> (español): dominio público.'))
 +S('Voz y música',L('Lectura de los versículos: la voz «Étienne», generada con ElevenLabs y utilizada con la licencia de la suscripción del editor.','Música del tiempo de oración: instrumental original creado con ElevenLabs Music.','Si falta un archivo, la voz del teléfono toma el relevo.'))
 +S('Fuentes',L('<b>Nunito</b> (Vernon Adams, Jacques Le Bailly): '+OFL+'.','<b>Literata</b> (TypeTogether): '+OFL+'.','Los archivos de las fuentes se alojan en el sitio, con su licencia (carpeta fonts).'))
 +S('Programas y servicios',L('<b>PeerJS</b>: licencia MIT.','<b>Google Firebase</b>, <b>GoatCounter</b>, <b>GitHub Pages</b>: servicios utilizados según sus condiciones.'))
 +S('Aplicación','Código, diseño, juegos, iconos y textos: Witness Factory.')),
}
CSS=""":root{--bg:#F6F5FF;--fg:#1B1C3A;--muted:#5B5E83;--card:#fff;--line:#E3E1F5;--accent:#6A45F5;--todo:#FFF1C9}
@media (prefers-color-scheme:dark){:root:not([data-t=light]){--bg:#10112A;--fg:#F3F4FF;--muted:#A9ACCD;--card:#1A1C3D;--line:#2C2F5C;--accent:#9C86FF;--todo:#4A3B0F;color-scheme:dark}}
:root[data-t=dark]{--bg:#10112A;--fg:#F3F4FF;--muted:#A9ACCD;--card:#1A1C3D;--line:#2C2F5C;--accent:#9C86FF;--todo:#4A3B0F;color-scheme:dark}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:680px;margin:0 auto;padding-block:20px 60px;padding-left:max(18px,env(safe-area-inset-left,0px));padding-right:max(18px,env(safe-area-inset-right,0px))}
h1{font-size:1.7rem;line-height:1.2;margin:14px 0 4px;text-wrap:balance}h2{font-size:1.1rem;margin:26px 0 6px;color:var(--accent)}
p,li{margin:6px 0}ul{padding-left:1.2em}.muted{color:var(--muted);font-size:.92rem}
.card{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:14px 16px;margin-top:16px}
mark{background:var(--todo);color:inherit;padding:0 4px;border-radius:4px}a{color:var(--accent)}
nav{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.95rem}nav a[aria-current]{font-weight:800;text-decoration:none;color:var(--fg)}
.langs{display:flex;gap:8px;margin-top:10px}.langs button{font:inherit;border:2px solid var(--line);background:var(--card);color:var(--fg);border-radius:999px;padding:4px 12px;min-height:40px;cursor:pointer}
.langs button[aria-pressed=true]{border-color:var(--accent);font-weight:800}
section[lang]{display:none}html[data-l=fr] section[lang=fr],html[data-l=en] section[lang=en],html[data-l=es] section[lang=es]{display:block}"""
JS="""(function(){var q=(location.search.match(/[?&]lang=(fr|en|es)/)||[])[1],s;try{s=localStorage.getItem('vs-lang')}catch(e){}
var l=q||(/^(fr|en|es)$/.test(s||'')?s:((navigator.language||'fr').slice(0,2)));if(!/^(fr|en|es)$/.test(l))l='fr';
function set(x){l=x;document.documentElement.dataset.l=x;document.documentElement.lang=x;var t=document.querySelector('section[lang='+x+'] h1');if(t)document.title=t.textContent+' · Verset School';
[].forEach.call(document.querySelectorAll('.langs button'),function(b){b.setAttribute('aria-pressed',String(b.value===x))});
[].forEach.call(document.querySelectorAll('a[data-p]'),function(a){a.href=a.getAttribute('data-p')+'?lang='+x})}
/* même apparence que dans l'appli (Clair, Sombre, Nuit, nuit automatique) */try{var st=JSON.parse(localStorage.getItem('verset-school')||'{}'),lk=st.look||'auto',hr=new Date().getHours();if(lk==='dark'||lk==='night'||(st.nightAuto&&(hr>=21||hr<7)))document.documentElement.dataset.t='dark';else if(lk==='light')document.documentElement.dataset.t='light'}catch(e){}
set(l);[].forEach.call(document.querySelectorAll('.langs button'),function(b){b.onclick=function(){set(b.value)}})})();"""
def page(name):
    out=['<!doctype html><html lang="fr" data-l="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
         '<meta name="robots" content="index,follow"><title>'+H.escape(C[name]['fr'][0])+' · Verset School</title><link rel="icon" href="icon-192.png"><style>'+CSS+'</style></head><body><main>']
    for l in ('fr','en','es'):
        t,body=C[name][l]
        nav='<nav aria-label="'+UI[l][2]+'">'+''.join('<a data-p="'+p+'.html" href="'+p+'.html?lang='+l+'"'+(' aria-current="page"' if p==name else '')+'>'+NAV[l][i]+'</a>' for i,p in enumerate(PAGES))+'</nav>'
        # liens internes et retour à l'appli : gardent la langue de la page (utile si le navigateur bloque l'enregistrement)
        body=re.sub(r'href="((?:'+'|'.join(PAGES)+r')\.html)"',lambda m:'data-p="'+m.group(1)+'" href="'+m.group(1)+'?lang='+l+'"',body)
        back='<a data-p="./" href="./?lang='+l+'">'
        out.append('<section lang="'+l+'"><p>'+back+'← '+UI[l][1]+'</a></p>'+nav+'<h1>'+t+'</h1><p class="muted">Verset School · '+UI[l][0]+UPDATED[l]+'</p>'+body+'<p style="margin-top:30px">'+back+UI[l][1]+'</a></p></section>')
    out.append('<div class="langs" role="group" aria-label="Langue / Language / Idioma"><button type="button" value="fr">Français</button><button type="button" value="en">English</button><button type="button" value="es">Español</button></div>')
    out.append('</main><script>'+JS+'</script></body></html>\n')
    return ''.join(out)
def build(root):
    for p in PAGES:
        open(os.path.join(root,p+'.html'),'w',encoding='utf-8').write(page(p))
if __name__=='__main__':
    build(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
