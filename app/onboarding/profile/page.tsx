'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthScreen } from '@/components/AuthScreen';
import { AvatarUpload } from '@/components/AvatarUpload';
import { Button } from '@/components/Button';
import { CropPhotoModal } from '@/components/CropPhotoModal';
import { ProfileField } from '@/components/ProfileField';
import { uploadPhoto, usernameTaken } from '@/lib/mockAuth';
import { writeProfile } from '@/lib/profile';
import { readAuth } from '@/lib/session';
import { isValidUsername } from '@/lib/validation';
import { ASSETS } from '@/lib/assets';

const MAX_BYTES = 5 * 1024 * 1024;
const ERR_FILE = 'This file is too large. Please use a PNG or JPG under 5MB.';
const ERR_SMALL = 'This image is too small. Please use at least 300 × 300px.';
const ERR_REQUIRED = 'A profile photo is required';

export default function ProfileCompletionPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState<string>();
  const [fileName, setFileName] = useState('');
  const [cropSrc, setCropSrc] = useState<string>();
  const [photoError, setPhotoError] = useState<string>();
  const [usernameError, setUsernameError] = useState<string>();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { email, phone } = readAuth();
    if (!email && !phone) router.replace('/login');
  }, [router]);

  const fieldsFilled = !!firstName.trim() && !!lastName.trim() && !!username.trim();

  function onPickFile(file: File) {
    setPhotoError(undefined);
    setFileName(file.name);
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > MAX_BYTES) {
      setPhotoError(ERR_FILE);
      return;
    }
    const url = URL.createObjectURL(file);
    const probe = new Image();
    probe.onload = () => {
      if (probe.naturalWidth < 300 || probe.naturalHeight < 300) {
        URL.revokeObjectURL(url);
        setPhotoError(ERR_SMALL);
      } else {
        setCropSrc(url);
      }
    };
    probe.onerror = () => {
      URL.revokeObjectURL(url);
      setPhotoError(ERR_FILE);
    };
    probe.src = url;
  }

  function closeCrop() {
    if (cropSrc) URL.revokeObjectURL(cropSrc);
    setCropSrc(undefined);
  }

  async function onCropSave(dataUrl: string) {
    const ok = await uploadPhoto(dataUrl, fileName);
    if (ok) {
      setAvatar(dataUrl);
      setPhotoError(undefined);
      closeCrop();
    }
    return ok;
  }

  async function onContinue() {
    if (!fieldsFilled || loading || photoError) return;
    if (!avatar) {
      setPhotoError(ERR_REQUIRED);
      return;
    }
    const u = username.trim().toLowerCase();
    if (!isValidUsername(u)) {
      setUsernameError('Use 3–30 letters, numbers, dots or underscores.');
      setSuggestions([]);
      return;
    }
    setLoading(true);
    try {
      if (await usernameTaken(u)) {
        const last = lastName.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
        setUsernameError('This username is already taken.');
        setSuggestions(
          [last && `${u}.${last}`, last && `${u}_${last[0]}`, `its${u}`].filter(Boolean) as string[],
        );
        return;
      }
      writeProfile({ firstName: firstName.trim(), lastName: lastName.trim(), username: u, avatar });
      router.push('/onboarding/website');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthScreen blur="heavy">
      <div className="flex w-[440px] max-w-full flex-col items-center gap-6 rounded-2xl border border-line bg-surface-raised px-6 py-12 shadow-elev-card sm:px-10">
        <h1 className="whitespace-nowrap font-helper text-[28px] font-bold leading-normal text-ink">Complete your profile</h1>
        <p className="-mt-3 font-helper text-sm leading-normal text-ink-2">This is how fans will see you.</p>

        <AvatarUpload src={avatar} error={!!photoError} onPick={onPickFile} />

        {photoError && (
          <p role="alert" className="flex max-w-[331px] items-start gap-1.5 text-center font-helper text-xs leading-normal text-error-text">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="size-4 shrink-0" src={ASSETS.iconWarningError} alt="" />
            {photoError}
          </p>
        )}

        <div className="flex w-full gap-3">
          <ProfileField
            id="firstName"
            label="First Name"
            placeholder="First name"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <ProfileField
            id="lastName"
            label="Last Name"
            placeholder="Last name"
            autoComplete="family-name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div className="flex w-full flex-col">
          <ProfileField
            id="username"
            label="Username"
            placeholder="Choose a username"
            autoComplete="username"
            value={username}
            error={usernameError}
            onChange={(e) => {
              setUsername(e.target.value.toLowerCase().replace(/\s/g, ''));
              setUsernameError(undefined);
              setSuggestions([]);
            }}
            onKeyDown={(e) => e.key === 'Enter' && onContinue()}
          >
            {suggestions.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-helper text-xs leading-normal text-[#73737a]">Try:</span>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setUsername(s);
                      setUsernameError(undefined);
                      setSuggestions([]);
                    }}
                    className="rounded-full bg-[#f2f2f5] px-2.5 py-1 font-helper text-xs leading-normal text-[#17171c] hover:bg-[#e8e8ed]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </ProfileField>
        </div>

        <p className="font-helper text-xs leading-normal text-ink-3">creators.app/{username || 'username'}</p>

        {/* Gray (#8a8a94) "blocked" style while a photo error is showing, as in Figma */}
        <Button
          inter
          disabled={!fieldsFilled || loading}
          onClick={onContinue}
          className={photoError ? 'bg-[#8a8a94]! text-white! hover:bg-[#8a8a94]!' : ''}
        >
          Continue
        </Button>
      </div>

      {cropSrc && <CropPhotoModal src={cropSrc} onCancel={closeCrop} onSave={onCropSave} />}
    </AuthScreen>
  );
}