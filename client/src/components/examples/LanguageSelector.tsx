import LanguageSelector from '../LanguageSelector';

export default function LanguageSelectorExample() {
  const handleLanguageSelect = (language: any) => {
    console.log('Language selected:', language);
  };

  const handleLocationRequest = () => {
    console.log('Location access requested');
  };

  return (
    <LanguageSelector 
      onLanguageSelect={handleLanguageSelect}
      onLocationRequest={handleLocationRequest}
    />
  );
}