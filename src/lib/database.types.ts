export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          id: number
          new_data: Json | null
          occurred_at: string
          old_data: Json | null
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          id?: never
          new_data?: Json | null
          occurred_at?: string
          old_data?: Json | null
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          id?: never
          new_data?: Json | null
          occurred_at?: string
          old_data?: Json | null
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      cash_settings: {
        Row: {
          correction_reason: string | null
          opening_balance_idr: number
          opening_date: string
          singleton: boolean
          updated_at: string
          updated_by: string
        }
        ComputedFields: never
        Insert: {
          correction_reason?: string | null
          opening_balance_idr: number
          opening_date: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string
        }
        Update: {
          correction_reason?: string | null
          opening_balance_idr?: number
          opening_date?: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          context: string
          created_at: string
          created_by: string
          direction: string
          id: string
          is_archived: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          context: string
          created_at?: string
          created_by?: string
          direction: string
          id?: string
          is_archived?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          context?: string
          created_at?: string
          created_by?: string
          direction?: string
          id?: string
          is_archived?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      income_splits: {
        Row: {
          basis_note: string
          business_type: string
          created_at: string
          created_by: string
          distributable_amount_idr: number
          family_share_idr: number
          id: string
          recipient_denominator: number
          recipient_label: string
          recipient_numerator: number
          recipient_share_idr: number
          transaction_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          basis_note: string
          business_type: string
          created_at?: string
          created_by?: string
          distributable_amount_idr: number
          family_share_idr: number
          id?: string
          recipient_denominator: number
          recipient_label: string
          recipient_numerator: number
          recipient_share_idr: number
          transaction_id: string
          updated_at?: string
        }
        Update: {
          basis_note?: string
          business_type?: string
          created_at?: string
          created_by?: string
          distributable_amount_idr?: number
          family_share_idr?: number
          id?: string
          recipient_denominator?: number
          recipient_label?: string
          recipient_numerator?: number
          recipient_share_idr?: number
          transaction_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "income_splits_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "income_splits_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: true
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_bills: {
        Row: {
          amount_idr: number
          billing_month: string
          created_at: string
          created_by: string
          due_date: string | null
          id: string
          name: string
          payment_transaction_id: string | null
          status: string
          template_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_idr: number
          billing_month: string
          created_at?: string
          created_by?: string
          due_date?: string | null
          id?: string
          name: string
          payment_transaction_id?: string | null
          status?: string
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          amount_idr?: number
          billing_month?: string
          created_at?: string
          created_by?: string
          due_date?: string | null
          id?: string
          name?: string
          payment_transaction_id?: string | null
          status?: string
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "monthly_bills_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "monthly_bills_payment_transaction_id_fkey"
            columns: ["payment_transaction_id"]
            isOneToOne: true
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "monthly_bills_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "recurring_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      obligation_payments: {
        Row: {
          amount_idr: number
          created_at: string
          created_by: string
          id: string
          obligation_id: string
          transaction_id: string
        }
        ComputedFields: never
        Insert: {
          amount_idr: number
          created_at?: string
          created_by?: string
          id?: string
          obligation_id: string
          transaction_id: string
        }
        Update: {
          amount_idr?: number
          created_at?: string
          created_by?: string
          id?: string
          obligation_id?: string
          transaction_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "obligation_payments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obligation_payments_obligation_id_fkey"
            columns: ["obligation_id"]
            isOneToOne: false
            referencedRelation: "obligations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obligation_payments_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: true
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      obligations: {
        Row: {
          counterparty: string | null
          created_at: string
          created_by: string
          due_date: string | null
          id: string
          kind: string
          notes: string | null
          outstanding_amount_idr: number
          principal_amount_idr: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          counterparty?: string | null
          created_at?: string
          created_by?: string
          due_date?: string | null
          id?: string
          kind: string
          notes?: string | null
          outstanding_amount_idr: number
          principal_amount_idr: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          counterparty?: string | null
          created_at?: string
          created_by?: string
          due_date?: string | null
          id?: string
          kind?: string
          notes?: string | null
          outstanding_amount_idr?: number
          principal_amount_idr?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "obligations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
          is_active: boolean
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          id: string
          is_active?: boolean
          role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          is_active?: boolean
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      recurring_templates: {
        Row: {
          category_id: string
          created_at: string
          created_by: string
          default_amount_idr: number | null
          due_day: number
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          created_by?: string
          default_amount_idr?: number | null
          due_day: number
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          category_id?: string
          created_at?: string
          created_by?: string
          default_amount_idr?: number | null
          due_day?: number
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurring_templates_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurring_templates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount_idr: number
          business_date: string
          category_id: string
          classification: string
          context_label: string | null
          corrected_from: string | null
          created_at: string
          created_by: string
          direction: string
          evidence_path: string | null
          id: string
          is_void: boolean
          notes: string | null
          updated_at: string
          void_reason: string | null
        }
        ComputedFields: never
        Insert: {
          amount_idr: number
          business_date: string
          category_id: string
          classification: string
          context_label?: string | null
          corrected_from?: string | null
          created_at?: string
          created_by?: string
          direction: string
          evidence_path?: string | null
          id?: string
          is_void?: boolean
          notes?: string | null
          updated_at?: string
          void_reason?: string | null
        }
        Update: {
          amount_idr?: number
          business_date?: string
          category_id?: string
          classification?: string
          context_label?: string | null
          corrected_from?: string | null
          created_at?: string
          created_by?: string
          direction?: string
          evidence_path?: string | null
          id?: string
          is_void?: boolean
          notes?: string | null
          updated_at?: string
          void_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transactions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_corrected_from_fkey"
            columns: ["corrected_from"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
