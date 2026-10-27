import type { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export function AuthCard(props: {
  readonly title: string;
  readonly subtitle: string;
  readonly footer: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:py-20">
      <Card>
        <CardHeader>
          <CardTitle>
            <h1 className="text-2xl">{props.title}</h1>
          </CardTitle>
          <CardDescription>{props.subtitle}</CardDescription>
        </CardHeader>
        <CardContent>{props.children}</CardContent>
        <CardFooter className="justify-center text-sm text-muted-foreground">{props.footer}</CardFooter>
      </Card>
    </div>
  );
}
