import ProductDetails from '../../components/ProductDetails';
import { useRouter } from 'next/router';

export default function ProductDetailsPage() {
  const router = useRouter();
  const { id } = router.query;
  return (
    <div className="container mx-auto py-8">
      <ProductDetails productId={id} />
    </div>
  );
}
