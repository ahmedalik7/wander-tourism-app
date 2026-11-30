import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonLabel, IonButton, IonIcon, IonFab, IonFabButton, IonModal, IonImg,
  IonBadge, IonButtons, IonChip, IonThumbnail,
    IonMenuButton 
} from '@ionic/react';
import { star, close, expand } from 'ionicons/icons';

type Review = {
  id: string;
  title: string;
  text: string;
  rating: string;
  image?: string;
  date?: string;
  variation?: string;
  sellerResponse?: string;
};

const Ratings = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filteredReviews, setFilteredReviews] = useState<Review[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get('http://localhost/travelapp/backend/getReview.php');
        setReviews(res.data);
        setFilteredReviews(res.data);
      } catch (err) {
        console.error("Fetching error:", err);
      }
    };
    fetchReviews();
  }, []);

  const filterByRating = (rating: number | null) => {
    setSelectedRating(rating);
    if (rating === null) {
      setFilteredReviews(reviews);
    } else {
      setFilteredReviews(reviews.filter(r => parseInt(r.rating) === rating));
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
            <IonButtons slot="start">
                <IonMenuButton></IonMenuButton>
            </IonButtons>
          <IonTitle>Shop Rating</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonIcon icon={star} />
              <IonBadge color="primary">{reviews.length}</IonBadge>
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {/* Rating Filter */}
        <div className="ion-padding-horizontal ion-padding-top">
          <IonChip outline={selectedRating !== null} onClick={() => filterByRating(null)}>
            All ({reviews.length})
          </IonChip>
          
          {[5, 4, 3, 2, 1].map(star => {
            const count = reviews.filter(r => parseInt(r.rating) === star).length;
            return (
              <IonChip 
                key={star}
                outline={selectedRating !== star}
                onClick={() => filterByRating(star)}
              >
                {star} Star ({count})
              </IonChip>
            );
          })}
        </div>

        {/* Reviews List */}
        <IonList>
          {filteredReviews.map((review) => (
            <IonItem key={review.id}>
              <div slot="start" style={{ textAlign: 'center' }}>
                <IonBadge color="primary">{review.rating}</IonBadge>
                <div>Stars</div>
              </div>
              
              <IonLabel className="ion-text-wrap">
                <h2>{review.title}</h2>
                {review.variation && <p>Variation: {review.variation}</p>}
                <p>{review.text}</p>
                {review.date && <p style={{ color: '#666' }}>{review.date}</p>}
                
                {review.sellerResponse && (
                  <div style={{ marginTop: '10px', padding: '10px', background: '#f5f5f5' }}>
                    <strong>Seller Response:</strong>
                    <p>{review.sellerResponse}</p>
                  </div>
                )}
              </IonLabel>

              {review.image && (
                <IonThumbnail slot="end">
                  <IonImg 
                    src={`http://localhost/travelapp/backend/uploads/${review.image}`}
                    onClick={() => setPreviewImage(`http://localhost/travelapp/backend/uploads/${review.image}`)}
                    style={{ cursor: 'pointer' }}
                  />
                  <IonIcon 
                    icon={expand} 
                    size="small" 
                    style={{ position: 'absolute', right: 5, bottom: 5, background: 'rgba(0,0,0,0.5)', color: 'white', borderRadius: '50%' }}
                  />
                </IonThumbnail>
              )}
            </IonItem>
          ))}
        </IonList>

        {/* Image Preview Modal */}
        <IonModal isOpen={!!previewImage} onDidDismiss={() => setPreviewImage(null)}>
          <IonHeader>    
            <IonToolbar>
              <IonButtons slot="end">
                  <IonButton onClick={() => setPreviewImage(null)}>
                    <IonIcon icon={close} />
                  </IonButton>
              </IonButtons>
            </IonToolbar>    
          </IonHeader>
          <IonContent className="ion-padding">
            <IonButtons slot="end">
              <IonButton onClick={() => setPreviewImage(null)}>
                <IonIcon icon={close} />
              </IonButton>
            </IonButtons>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <IonImg 
                src={previewImage || ''} 
                style={{ maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain' }}
              />
            </div>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Ratings;