import { 
    IonContent, 
    IonHeader, 
    IonItem, 
    IonMenu, 
    IonMenuToggle, 
    IonPage, 
    IonRouterOutlet, 
    IonSplitPane, 
    IonTitle, 
    IonToolbar, 
    IonIcon,
    IonButton
} from '@ionic/react';
import { Redirect, Route, useLocation } from 'react-router-dom';
import Explore from './Explore';
import Book from './Book';
import Revieww from './Revieww';
import Services from './Services';
import Ratings from './Ratings';
import '../css/Menu.css';

import { homeOutline, newspaperOutline,airplaneOutline,starOutline,accessibilityOutline, logOutOutline  } from 'ionicons/icons';

const Menu: React.FC = () => {
    
    const location = useLocation();

    const paths = [
        { name: 'Explore', url: '/app/explore', icon: homeOutline },
        { name: 'Book', url: '/app/book', icon: airplaneOutline},
        { name: 'Services', url: '/app/services', icon: accessibilityOutline },
        { name: 'Review', url: '/app/revieww', icon: newspaperOutline },
        { name: 'Ratings', url: '/app/ratings', icon: starOutline }
    ];
    

    return (
        <IonPage>
        <IonSplitPane contentId="main">
            <IonMenu contentId="main" type="overlay">
                <IonHeader>
                    <IonToolbar>
                        <IonTitle>Menu</IonTitle>
                    </IonToolbar>
                </IonHeader>

                <IonContent>
                    {paths.map((item, index) => (
                        <IonMenuToggle key={index} autoHide={false}>
                            <IonItem
                                routerLink={item.url}
                                routerDirection="none"
                                detail={false}
                                color={location.pathname === item.url ? 'primary' : ''}
                            >
                                <IonIcon slot="start" icon={item.icon} />
                                {item.name}
                            </IonItem>
                        </IonMenuToggle>
                    ))}
                    <IonButton routerLink='/' routerDirection='back' expand='full'>
                        <IonIcon icon={logOutOutline}></IonIcon>
                        Logout
                    </IonButton>
                </IonContent>
            </IonMenu>

            <IonRouterOutlet id="main">
                <Route exact path="/app/explore" component={Explore} />
                <Route exact path="/app/book" component={Book} />
                <Route exact path="/app/services" component={Services} />
                <Route exact path="/app/revieww" component={Revieww} />
                <Route exact path="/app/ratings" component={Ratings} />
                <Route exact path="/app">
                    <Redirect to='/app/explore'/>
                    <Redirect to='/app/book'/>
                    <Redirect to='/app/services'/>
                    <Redirect to='/app/revieww'/>
                    <Redirect to='/app/ratings'/>
                </Route>
            </IonRouterOutlet>
        </IonSplitPane>
        </IonPage>
    );
};

export default Menu;