import React from 'react'

export default function PrivacyRoute() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Privacy
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Draft privacy notice placeholder. Replace with the campaign’s full policy before launch.
        </p>
      </header>

      <div className="prose prose-gray mt-8 max-w-none">
        <p className="text-base leading-7 text-gray-600">
          We collect contact details you submit through forms such as Adopt a Prisoner so organizers
          can follow up. Form submissions are stored in this site’s database and are not sold.
        </p>
        <p className="mt-4 text-base leading-7 text-gray-500">
          Questions about data handling can be directed to the contact email in Site settings once
          configured.
        </p>
      </div>
    </div>
  )
}
