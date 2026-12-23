import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export const UnauthorizedPage = () => {
  const { role } = useAuth();

  return (
    <section className="flex min-h-[82vh] items-center bg-navy-950 pb-20 pt-32 text-white">
      <div className="container-luxury">
        <Card
          variant="navy"
          hoverable={false}
          className="mx-auto max-w-xl border-gold-400/30 bg-navy-900 p-8 text-center sm:p-10"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-red-400/40 bg-red-500/15 text-red-300">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <Badge variant="outline" className="mt-5">
            403 — Access Restricted
          </Badge>
          <h1 className="mt-4 font-display text-3xl font-semibold text-white">
            Insufficient Role Permissions
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-navy-200">
            Your current role (<strong>{role || 'guest'}</strong>) does not have
            permission to view this portal. Please return to your authorized
            dashboard or sign in with the appropriate account.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button
              to="/profile"
              variant="gold"
              size="md"
              leftIcon={ArrowLeft}
            >
              Go to Profile
            </Button>
            <Button to="/" variant="outline-light" size="md">
              Home
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};
