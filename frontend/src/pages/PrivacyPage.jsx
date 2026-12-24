function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto mt-16 px-6 pb-16">
      <p className="font-mono-label text-xs uppercase text-signal mb-2">Legal</p>
      <h1 className="font-display text-3xl font-semibold mb-8">Privacy Briefing</h1>

      <div className="space-y-6 text-ink/70 leading-relaxed">
        <div>
          <p className="font-medium text-ink mb-1">Account information</p>
          <p className="text-sm">We store your email address, a password hash for password-based accounts, account plan details, and usage records needed to operate the service.</p>
        </div>
        <div>
          <p className="font-medium text-ink mb-1">Uploaded files and history</p>
          <p className="text-sm">Prediction history stores result metadata such as file name, media type, verdict, confidence value, and date. Whether the original upload remains available depends on the server's media-retention configuration. With the default setting (PERSIST_MEDIA=false), uploaded files are deleted after analysis and cannot be replayed from History. If media retention is enabled, files are stored on the hosting instance; temporary hosting storage may be cleared during a restart or redeployment. Do not upload highly sensitive material unless you are comfortable with this processing and retention behavior.</p>
        </div>
        <div>
          <p className="font-medium text-ink mb-1">Live Detection</p>
          <p className="text-sm">Live Detection sends camera frames to the server for analysis while the session is active. When you stop a session, the browser may upload its recording to save a history entry. Original media availability follows the same retention setting described above. You can deny camera access or stop the session at any time.</p>
        </div>
        <div>
          <p className="font-medium text-ink mb-1">Who can access your data</p>
          <p className="text-sm">Your account can access its own prediction history and any retained media. The admin dashboard is intended for aggregate statistics and account administration; it does not grant access to another user's retained media through the media-view endpoint. Developer API uploads are not retained as raw media after inference.</p>
        </div>
        <div>
          <p className="font-medium text-ink mb-1">Third-party services</p>
          <p className="text-sm">Google sign-in is processed using Google OAuth. Paid checkout is handled by Razorpay; Veritas does not store your card details. Your browser communicates with the deployed Veritas API to process checks and account actions.</p>
        </div>
        <div>
          <p className="font-medium text-ink mb-1">Detection limitations</p>
          <p className="text-sm">Automated results are probabilistic signals, not proof that media is authentic or manipulated. Models can make mistakes. Do not use a result as the sole basis for identity verification, legal decisions, financial transfers, or accusations. Verify important claims through independent trusted channels.</p>
        </div>
      </div>
      <p className="mt-8 text-xs text-ink/40">This page describes the current application behavior and deployment configuration. The operator should review it and add contact details and any jurisdiction-specific disclosures before opening the service to the public.</p>
    </div>
  );
}

export default PrivacyPage;
