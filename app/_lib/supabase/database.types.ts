export type ContentStatus = "draft" | "published" | "archived";
export type EnquiryStatus = "new" | "in_review" | "closed";
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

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
          client_commitment: string | null;
          created_at: string;
          id: string;
          is_featured: boolean;
          primary_image_alt: string | null;
          primary_image_path: string | null;
          published_at: string | null;
          seo_description: string | null;
          seo_title: string | null;
          quality_assurance: string | null;
          slug: string;
          sort_order: number;
          status: ContentStatus;
          summary: string;
          title: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["services"]["Row"]> & Pick<Database["public"]["Tables"]["services"]["Row"], "title" | "slug" | "summary">;
        Update: Partial<Database["public"]["Tables"]["services"]["Row"]>;
        Relationships: [];
      };
      service_approach_items: {
        Row: {
          created_at: string;
          description: string;
          display_order: number;
          id: string;
          service_id: string;
          title: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["service_approach_items"]["Row"]> & Pick<Database["public"]["Tables"]["service_approach_items"]["Row"], "service_id" | "title" | "description">;
        Update: Partial<Database["public"]["Tables"]["service_approach_items"]["Row"]>;
        Relationships: [{ foreignKeyName: "service_approach_items_service_id_fkey"; columns: ["service_id"]; referencedRelation: "services"; referencedColumns: ["id"] }];
      };
      service_offerings: {
        Row: {
          created_at: string;
          description: string;
          display_order: number;
          id: string;
          service_id: string;
          title: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["service_offerings"]["Row"]> & Pick<Database["public"]["Tables"]["service_offerings"]["Row"], "service_id" | "title" | "description">;
        Update: Partial<Database["public"]["Tables"]["service_offerings"]["Row"]>;
        Relationships: [{ foreignKeyName: "service_offerings_service_id_fkey"; columns: ["service_id"]; referencedRelation: "services"; referencedColumns: ["id"] }];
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
          business_phone: string | null;
          closed_at: string | null;
          company: string;
          country: string | null;
          email: string;
          first_name: string;
          id: string;
          last_name: string;
          questions_comments: string | null;
          status: EnquiryStatus;
          submitted_at: string;
          title: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["enquiries"]["Row"]> & Pick<Database["public"]["Tables"]["enquiries"]["Row"], "first_name" | "last_name" | "email" | "title" | "company">;
        Update: Partial<Database["public"]["Tables"]["enquiries"]["Row"]>;
        Relationships: [];
      };
      clients: {
        Row: {
          created_at: string;
          display_order: number;
          id: string;
          logo_path: string | null;
          name: string;
          status: ContentStatus;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["clients"]["Row"]> & Pick<Database["public"]["Tables"]["clients"]["Row"], "name">;
        Update: Partial<Database["public"]["Tables"]["clients"]["Row"]>;
        Relationships: [];
      };
      team_members: {
        Row: {
          bio: string | null;
          created_at: string;
          display_order: number;
          email: string | null;
          id: string;
          image_path: string | null;
          linkedin_url: string | null;
          name: string;
          phone: string | null;
          status: ContentStatus;
          title: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["team_members"]["Row"]> & Pick<Database["public"]["Tables"]["team_members"]["Row"], "name" | "title">;
        Update: Partial<Database["public"]["Tables"]["team_members"]["Row"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      replace_service_items: {
        Args: { target_service_id: string; approach_items: Json; offering_items: Json };
        Returns: undefined;
      };
    };
    Enums: { content_status: ContentStatus; enquiry_status: EnquiryStatus };
    CompositeTypes: Record<string, never>;
  };
};
