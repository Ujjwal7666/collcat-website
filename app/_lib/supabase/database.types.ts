export type ContentStatus = "draft" | "published" | "archived";
export type EnquiryStatus = "new" | "in_review" | "closed";

export type Database = {
  public: {
    Tables: {
      admin_users: {
        Row: { created_at: string; user_id: string };
        Insert: { created_at?: string; user_id: string };
        Update: { created_at?: string; user_id?: string };
        Relationships: [];
      };
      services: {
        Row: {
          created_at: string;
          description: string;
          id: string;
          is_featured: boolean;
          primary_image_alt: string | null;
          primary_image_path: string | null;
          published_at: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          sort_order: number;
          status: ContentStatus;
          summary: string;
          title: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["services"]["Row"]> & Pick<Database["public"]["Tables"]["services"]["Row"], "title" | "slug" | "summary" | "description">;
        Update: Partial<Database["public"]["Tables"]["services"]["Row"]>;
        Relationships: [];
      };
      case_studies: {
        Row: {
          approach: string | null;
          challenge: string | null;
          client_context: string | null;
          client_name: string | null;
          created_at: string;
          id: string;
          is_featured: boolean;
          outcome: string | null;
          primary_image_alt: string | null;
          primary_image_path: string | null;
          project_year: number | null;
          published_at: string | null;
          seo_description: string | null;
          seo_title: string | null;
          service_id: string | null;
          slug: string;
          sort_order: number;
          status: ContentStatus;
          story: string;
          summary: string;
          title: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["case_studies"]["Row"]> & Pick<Database["public"]["Tables"]["case_studies"]["Row"], "title" | "slug" | "summary" | "story">;
        Update: Partial<Database["public"]["Tables"]["case_studies"]["Row"]>;
        Relationships: [{ foreignKeyName: "case_studies_service_id_fkey"; columns: ["service_id"]; referencedRelation: "services"; referencedColumns: ["id"] }];
      };
      enquiries: {
        Row: {
          closed_at: string | null;
          email: string;
          id: string;
          message: string;
          name: string;
          organisation: string | null;
          status: EnquiryStatus;
          submitted_at: string;
          telephone: string | null;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["enquiries"]["Row"]> & Pick<Database["public"]["Tables"]["enquiries"]["Row"], "name" | "email" | "message">;
        Update: Partial<Database["public"]["Tables"]["enquiries"]["Row"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: { content_status: ContentStatus; enquiry_status: EnquiryStatus };
    CompositeTypes: Record<string, never>;
  };
};
