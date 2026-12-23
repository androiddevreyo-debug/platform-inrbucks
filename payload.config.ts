import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: 'users',
  },
  collections: [
    {
      slug: 'users',
      auth: true,
      admin: {
        useAsTitle: 'email',
      },
      fields: [
        { name: 'name', type: 'text' },
        {
          name: 'role',
          type: 'select',
          options: [
            { label: 'Super Admin', value: 'super_admin' },
            { label: 'Admin', value: 'admin' },
            { label: 'Moderator', value: 'moderator' },
            { label: 'Brand Manager', value: 'brand_manager' },
            { label: 'Consumer', value: 'consumer' },
            { label: 'Advertiser', value: 'advertiser' },
            { label: 'Legal Reviewer', value: 'legal_reviewer' },
          ],
          defaultValue: 'consumer',
          required: true,
        },
      ],
    },
    {
      slug: 'categories',
      admin: { useAsTitle: 'name' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'description', type: 'textarea' },
        { name: 'icon', type: 'text' },
      ],
    },
    {
      slug: 'brands',
      admin: { useAsTitle: 'name' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'category', type: 'relationship', relationTo: 'categories', required: true },
        { name: 'industry', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'websiteUrl', type: 'text' },
        { name: 'logoUrl', type: 'text' },
        { name: 'country', type: 'text', defaultValue: 'India' },
        { name: 'isVerified', type: 'checkbox', defaultValue: false },
        { name: 'positiveCount', type: 'number', defaultValue: 0 },
        { name: 'neutralCount', type: 'number', defaultValue: 0 },
        { name: 'negativeCount', type: 'number', defaultValue: 0 },
        { name: 'averageRating', type: 'number', defaultValue: 0 },
      ],
    },
    {
      slug: 'products',
      admin: { useAsTitle: 'name' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'brand', type: 'relationship', relationTo: 'brands', required: true },
        { name: 'description', type: 'textarea' },
      ],
    },
    {
      slug: 'submissions',
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'referenceCode', type: 'text', required: true, unique: true },
        { name: 'title', type: 'text', required: true },
        { name: 'content', type: 'textarea', required: true }, // PRIVATE original text
        { name: 'maskedContent', type: 'textarea' }, // PUBLIC profanity-filtered text
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Review', value: 'review' },
            { label: 'Complaint', value: 'complaint' },
            { label: 'Feedback', value: 'feedback' },
          ],
          required: true,
        },
        { name: 'brand', type: 'relationship', relationTo: 'brands', required: true },
        { name: 'product', type: 'relationship', relationTo: 'products' },
        {
          name: 'status',
          type: 'select',
          options: [
            { label: 'Draft', value: 'draft' },
            { label: 'Submitted', value: 'submitted' },
            { label: 'Under Moderation', value: 'under_moderation' },
            { label: 'More Info Requested', value: 'more_info_requested' },
            { label: 'Legal Review', value: 'legal_review' },
            { label: 'Approved', value: 'approved' },
            { label: 'Published', value: 'published' },
            { label: 'Rejected', value: 'rejected' },
            { label: 'Disputed', value: 'disputed' },
            { label: 'Removed', value: 'removed' },
          ],
          defaultValue: 'submitted',
          required: true,
        },
        {
          name: 'sentiment',
          type: 'select',
          options: [
            { label: 'Positive', value: 'positive' },
            { label: 'Neutral', value: 'neutral' },
            { label: 'Negative', value: 'negative' },
          ],
        },
        { name: 'rating', type: 'number', min: 1, max: 5 },
        { name: 'location', type: 'text' },
        { name: 'experienceDate', type: 'date' },
        { name: 'isGuest', type: 'checkbox', defaultValue: false },
        { name: 'authorEmail', type: 'text' },
        { name: 'authorName', type: 'text' },
        { name: 'author', type: 'relationship', relationTo: 'users' },
        { name: 'moderationFlags', type: 'json' },
      ],
    },
    {
      slug: 'brand-responses',
      admin: { useAsTitle: 'id' },
      fields: [
        { name: 'submission', type: 'relationship', relationTo: 'submissions', required: true },
        { name: 'brand', type: 'relationship', relationTo: 'brands', required: true },
        { name: 'officialResponse', type: 'textarea', required: true },
        { name: 'maskedResponse', type: 'textarea' },
        {
          name: 'status',
          type: 'select',
          options: [
            { label: 'Pending', value: 'pending' },
            { label: 'Approved', value: 'approved' },
            { label: 'Rejected', value: 'rejected' },
          ],
          defaultValue: 'pending',
          required: true,
        },
      ],
    },
    {
      slug: 'moderation-logs',
      admin: { useAsTitle: 'id' },
      fields: [
        { name: 'submission', type: 'relationship', relationTo: 'submissions', required: true },
        { name: 'moderator', type: 'relationship', relationTo: 'users', required: true },
        { name: 'action', type: 'text', required: true },
        { name: 'previousStatus', type: 'text' },
        { name: 'newStatus', type: 'text' },
        { name: 'reason', type: 'textarea' },
        { name: 'notes', type: 'textarea' },
      ],
    },
    {
      slug: 'advertisements',
      admin: { useAsTitle: 'campaignName' },
      fields: [
        { name: 'campaignName', type: 'text', required: true },
        { name: 'advertiserName', type: 'text', required: true },
        {
          name: 'format',
          type: 'select',
          options: [
            { label: 'Homepage Banner', value: 'banner' },
            { label: 'Category Sponsor', value: 'category_sponsor' },
            { label: 'Promotional Card', value: 'promotional_card' },
            { label: 'Sponsored Article', value: 'sponsored_article' },
          ],
          required: true,
        },
        { name: 'creativeUrl', type: 'text' },
        { name: 'destinationUrl', type: 'text', required: true },
        { name: 'targetCategory', type: 'relationship', relationTo: 'categories' },
        {
          name: 'status',
          type: 'select',
          options: [
            { label: 'Draft', value: 'draft' },
            { label: 'Submitted', value: 'submitted' },
            { label: 'Approved', value: 'approved' },
            { label: 'Rejected', value: 'rejected' },
            { label: 'Active', value: 'active' },
            { label: 'Paused', value: 'paused' },
          ],
          defaultValue: 'submitted',
          required: true,
        },
        { name: 'startDate', type: 'date' },
        { name: 'endDate', type: 'date' },
      ],
    },
    {
      slug: 'grievances',
      admin: { useAsTitle: 'referenceNumber' },
      fields: [
        { name: 'referenceNumber', type: 'text', required: true, unique: true },
        { name: 'complainantName', type: 'text', required: true },
        { name: 'complainantEmail', type: 'text', required: true },
        { name: 'subject', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        { name: 'targetSubmission', type: 'relationship', relationTo: 'submissions' },
        {
          name: 'status',
          type: 'select',
          options: [
            { label: 'Received', value: 'received' },
            { label: 'Under Review', value: 'under_review' },
            { label: 'Resolved', value: 'resolved' },
            { label: 'Escalated', value: 'escalated' },
          ],
          defaultValue: 'received',
          required: true,
        },
      ],
    },
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'inrbucks-secure-secret-key-2025',
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/inrbucks',
    },
  }),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
