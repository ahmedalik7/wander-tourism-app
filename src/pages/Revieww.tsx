import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon,
  IonList, IonItem, IonLabel, IonInput, IonTextarea, IonModal, IonFab, 
  IonFabButton, IonImg, IonLoading, IonAlert, IonThumbnail, IonButtons,
  IonMenuButton, IonText, IonBadge, IonGrid, IonRow, IonCol
} from '@ionic/react';
import { add, trash, create, star,expand,close } from 'ionicons/icons';
import { useState, useEffect, useRef } from 'react';
import axios from 'axios'; /*HTTP client library*/

type Revieww = {
  id: string;
  title: string;
  text: string;
  rating: string;
  image?: string;
  created_at?: string;
};

const Revieww: React.FC = () => {
  const [reviews, setReviews] = useState<Revieww[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState<string | null>(null);
  const [editingReview, setEditingReview] = useState<Revieww | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    text: '',
    rating: '',
    image: null as File | null,
    imagePreview: '' as string | null
  });

  const fetchReviews = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('http://localhost/travelapp/backend/getReview.php');
      setReviews(res.data);
    } catch (err) {
      console.error("Fetching error:", err);
      setError('Failed to fetch reviews');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData({
        ...formData, 
        image: file,
        imagePreview: URL.createObjectURL(file)
      });
    }
  };

  const validateForm = () => {
    if (!formData.text.trim()) {
      setError('Review text is required');
      return false;
    }

    if (!formData.rating || 
        parseInt(formData.rating) < 1 || 
        parseInt(formData.rating) > 5) {
      setError('Please select a rating between 1 and 5');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const data = new FormData();
      data.append('text', formData.text);
      data.append('rating', formData.rating);
      data.append('title', formData.title);
      if (formData.image) data.append('image', formData.image);

      if (editingReview) {
        data.append('id', editingReview.id);
        await axios.post('http://localhost/travelapp/backend/editReview.php', data);
      } else {
        await axios.post('http://localhost/travelapp/backend/addReview.php', data);
      }

      resetForm();
      fetchReviews();
    } catch (error) {
      console.error('Error submitting review:', error);
      setError("it failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsLoading(true);
    try {
      await axios.post('http://localhost/travelapp/backend/deleteReview.php', { id });
      fetchReviews();
    } catch (error) {
      console.error("Error deleting review", error);
      setError('Failed to delete review');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (review: Revieww) => {
    setEditingReview(review);
    setFormData({
      title: review.title,
      text: review.text,
      rating: review.rating,
      image: null,
      imagePreview: review.image 
        ? `http://localhost/travelapp/backend/uploads/${review.image}`
        : null
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      text: '',
      rating: '',
      image: null,
      imagePreview: null
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setEditingReview(null);
    setShowModal(false);
    setError(null);
  };

  const renderStars = (rating: string) => {
    const stars = [];
    const numRating = parseInt(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <IonIcon 
          key={i}
          icon={star} 
          color={i <= numRating ? 'warning' : 'medium'} 
        />
      );
    }
    return stars;
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Reviews</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding">
        <IonLoading isOpen={isLoading} message="Loading..." />
        
        <IonAlert
          isOpen={!!error}
          onDidDismiss={() => setError(null)}
          header="Error"
          message={error || ''}
          buttons={['OK']}
        />
        
        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => {
            setShowDeleteAlert(false);
            setReviewToDelete(null);
          }}
          header="Confirm Delete"
          message="Are you sure you want to delete this review?"
          buttons={[
            {
              text: 'Cancel',
              role: 'cancel'
            },
            {
              text: 'Delete',
              handler: () => {
                if (reviewToDelete) {
                  handleDelete(reviewToDelete);
                }
              }
            }
          ]}
        />

        <IonList>
          {reviews.length === 0 && !isLoading && (
            <IonText color="medium" className="ion-text-center">
              <p>No reviews yet. Be the first to share your experience!</p>
            </IonText>
          )}
          
          {reviews.map((review) => (
            <IonItem key={review.id} lines="full">
              {review.image && (
                <IonThumbnail slot="end">
                  <IonImg 
                    src={`http://localhost/travelapp/backend/uploads/${review.image}`}
                    onClick={() => setPreviewImage(`http://localhost/travelapp/backend/uploads/${review.image}`)}
                    style={{ cursor: 'pointer' }}/>
                <IonIcon 
                  icon={expand} 
                  size="small" 
                  style={{ position: 'absolute',  bottom: 5, background: 'rgba(0,0,0,0.5)', color: 'white', borderRadius: '50%' }}/>
                </IonThumbnail>
                )}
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
                    {/* Image content */}
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                      <IonImg 
                        src={previewImage || ''} 
                        style={{ maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain' }}
                      />
                    </div>
                  </IonContent>
              </IonModal>
              <IonLabel className="ion-text-wrap">
                <h2>{review.title || 'Untitled Review'}</h2>
                <div style={{ display: 'flex', alignItems: 'center', margin: '4px 0' }}>
                  {renderStars(review.rating)}
                </div>  
                <p style={{ whiteSpace: 'pre-line' }}>{review.text}</p>
              </IonLabel>
              
              <IonButtons slot="end">
                <IonButton 
                  size="small" 
                  onClick={() => handleEdit(review)}
                  fill="clear"
                >
                  <IonIcon icon={create} slot="icon-only" />
                </IonButton>
                <IonButton 
                  size="small" 
                  color="danger" 
                  onClick={() => {
                    setReviewToDelete(review.id);
                    setShowDeleteAlert(true);
                  }}
                  fill="clear"
                >
                  <IonIcon icon={trash} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonItem>
          ))}
        </IonList>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showModal} onDidDismiss={resetForm}>
          <IonContent className="ion-padding">
            <IonGrid>
              <IonRow className="ion-justify-content-between ion-align-items-center">
                <IonCol size="auto">
                  <h2>{editingReview ? 'Edit Review' : 'New Review'}</h2>
                </IonCol>
                <IonCol size="auto">
                  <IonButton 
                    fill="clear" 
                    color="medium" 
                    onClick={resetForm}
                  >
                    Close
                  </IonButton>
                </IonCol>
              </IonRow>
            </IonGrid>
            
            <IonInput 
              placeholder="Title (optional)" 
              value={formData.title} 
              onIonChange={e => setFormData({...formData, title: e.detail.value!})}
              className="ion-margin-bottom"
              clearInput
            />
            
            <div className="ion-margin-bottom">
              <IonText color="medium">Rating *</IonText>
              <IonInput 
                type="number" 
                placeholder="1-5" 
                value={formData.rating} 
                min="1" 
                max="5"
                onIonChange={e => setFormData({...formData, rating: e.detail.value!})}
                className="ion-margin-top"
              />
            </div>
            
            <div className="ion-margin-bottom">
              <IonText color="medium">Review *</IonText>
              <IonTextarea 
                placeholder="Share your experience..." 
                value={formData.text} 
                onIonChange={e => setFormData({...formData, text: e.detail.value!})} 
                rows={6}
                className="ion-margin-top"
                autoGrow
              />
            </div>
            
            <div className="ion-margin-bottom">
              <IonText color="medium">Image (optional)</IonText>
              <input 
                type="file" 
                onChange={handleFileChange} 
                accept="image/*"
                ref={fileInputRef}
                style={{ display: 'none' }}
                id="fileInput"
              />
              
              <IonGrid>
                <IonRow className="ion-align-items-center">
                  <IonCol size="auto">
                    <IonButton 
                      fill="outline" 
                      onClick={() => document.getElementById('fileInput')?.click()}
                    >
                      Choose Image
                    </IonButton>
                  </IonCol>
                  <IonCol>
                    {formData.imagePreview && (
                      <IonThumbnail style={{ borderRadius: '8px' }}>
                        <IonImg 
                          src={formData.imagePreview} 
                          alt="Preview" 
                          style={{ maxHeight: '60px' }}
                        />
                      </IonThumbnail>
                    )}
                  </IonCol>
                </IonRow>
              </IonGrid>
            </div>
            
            <IonButton 
              expand="block" 
              onClick={handleSubmit}
              className="ion-margin-top"
            >
              {editingReview ? 'Update Review' : 'Submit Review'}
            </IonButton>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Revieww;