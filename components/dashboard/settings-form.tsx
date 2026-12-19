"use client";

import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { saveSettingsAction } from "@/app/(dashboard)/dashboard/settings/actions";
import { settingsSchema, type SettingsInput } from "@/lib/validations/settings";

/**
 * 사이트 설정 폼. Zod 스키마로 클라이언트 검증을 하고,
 * 제출은 서버 액션으로 보내 결과를 토스트로 알립니다.
 * @param props.defaultValues 초기 설정 값
 */
export function SettingsForm({ defaultValues }: { defaultValues: SettingsInput }) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    defaultValues,
  });

  /**
   * 폼 제출 핸들러. 서버 액션을 호출하고 결과를 토스트로 표시합니다.
   * @param values 검증을 통과한 폼 값
   */
  function onSubmit(values: SettingsInput) {
    startTransition(async () => {
      try {
        const result = await saveSettingsAction(values);
        if (result.ok) {
          toast.success(result.message);
        } else {
          toast.error(result.error);
        }
      } catch {
        // 네트워크 오류 등 ActionResult를 받지 못한 경우에도 에러 경계로 넘어가지 않도록 처리
        toast.error("저장 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.");
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="siteName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="siteName">사이트 이름</FieldLabel>
              <Input
                {...field}
                id="siteName"
                aria-invalid={fieldState.invalid}
                placeholder="My Awesome App"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="contactEmail"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contactEmail">문의 이메일</FieldLabel>
              <Input
                {...field}
                id="contactEmail"
                type="email"
                aria-invalid={fieldState.invalid}
                placeholder="you@example.com"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="description">설명</FieldLabel>
              <Input
                {...field}
                id="description"
                aria-invalid={fieldState.invalid}
                aria-describedby="description-hint"
              />
              <FieldDescription id="description-hint">
                최대 200자까지 입력할 수 있습니다.
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending}>
            {isPending ? "저장 중..." : "저장"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
